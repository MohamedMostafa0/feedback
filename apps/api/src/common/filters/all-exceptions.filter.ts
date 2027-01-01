import {
  Catch,
  HttpException,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from "@nestjs/common";
import { STATUS_CODES } from "node:http";
import { AppError } from "../errors/app-error.js";
import {
  PROBLEM_CONTENT_TYPE,
  problemTypeFor,
  resolveTraceId,
  type ProblemDetails,
} from "../errors/problem-details.js";

type HttpRequest = {
  headers?: Record<string, string | string[] | undefined>;
};

type HttpResponse = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => HttpResponse;
  json: (body: unknown) => void;
};

const GENERIC_500 = {
  type: "about:blank",
  title: "Internal Server Error",
  status: 500,
  code: "INTERNAL_ERROR",
  detail: "An unexpected error occurred.",
} as const;

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest<HttpRequest>();
    const response = http.getResponse<HttpResponse>();
    const problem = this.toProblem(exception, resolveTraceId(request));

    if (problem.status >= 500) {
      this.logger.error(
        exception instanceof Error ? exception.message : "Unknown error",
      );
    }

    response.setHeader("Content-Type", PROBLEM_CONTENT_TYPE);
    response.setHeader("x-request-id", problem.traceId);
    response.status(problem.status).json(problem);
  }

  private toProblem(exception: unknown, traceId: string): ProblemDetails {
    if (exception instanceof AppError) {
      return {
        type: problemTypeFor(exception.code),
        title: exception.title,
        status: exception.status,
        code: exception.code,
        detail: exception.message,
        traceId,
        ...(exception.errors ? { errors: exception.errors } : {}),
      };
    }

    if (exception instanceof HttpException && exception.getStatus() < 500) {
      const status = exception.getStatus();
      return {
        type: "about:blank",
        title: STATUS_CODES[status] ?? "Error",
        status,
        code: `HTTP_${status}`,
        detail: exception.message,
        traceId,
      };
    }

    if (exception instanceof HttpException && exception.getStatus() !== 500) {
      const status = exception.getStatus();
      return {
        ...GENERIC_500,
        title: STATUS_CODES[status] ?? GENERIC_500.title,
        status,
        code: `HTTP_${status}`,
        traceId,
      };
    }

    return { ...GENERIC_500, traceId };
  }
}
