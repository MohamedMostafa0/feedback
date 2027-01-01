import {
  HttpException,
  ServiceUnavailableException,
  type ArgumentsHost,
} from "@nestjs/common";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OrganizationSlugTakenError } from "../../organizations/errors/organization-errors.js";
import { PROBLEM_CONTENT_TYPE } from "../errors/problem-details.js";
import { AllExceptionsFilter } from "./all-exceptions.filter.js";

function createHost(requestId?: string) {
  const json = vi.fn();
  const status = vi.fn();
  const setHeader = vi.fn();
  const response = { setHeader, status, json };
  status.mockReturnValue(response);

  return {
    host: {
      switchToHttp: () => ({
        getRequest: () => ({
          headers: requestId ? { "x-request-id": requestId } : {},
        }),
        getResponse: () => response,
      }),
    } as unknown as ArgumentsHost,
    response,
  };
}

describe("AllExceptionsFilter", () => {
  let filter: AllExceptionsFilter;

  beforeEach(() => {
    filter = new AllExceptionsFilter();
  });

  it("maps application errors to problem details", () => {
    const { host, response } = createHost("req-abc.123");

    filter.catch(new OrganizationSlugTakenError(), host);

    expect(response.setHeader).toHaveBeenCalledWith(
      "Content-Type",
      PROBLEM_CONTENT_TYPE,
    );
    expect(response.setHeader).toHaveBeenCalledWith(
      "x-request-id",
      "req-abc.123",
    );
    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith({
      type: "urn:problem-type:organization-slug-taken",
      title: "Conflict",
      status: 409,
      code: "ORGANIZATION_SLUG_TAKEN",
      detail: "Portal slug already exists.",
      traceId: "req-abc.123",
    });
  });

  it("maps client HTTP exceptions to problem details", () => {
    const { host, response } = createHost("req-abc.123");

    filter.catch(new HttpException("Nope", 400), host);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({
      type: "about:blank",
      title: "Bad Request",
      status: 400,
      code: "HTTP_400",
      detail: "Nope",
      traceId: "req-abc.123",
    });
  });

  it("hides unexpected errors behind a generic 500", () => {
    const { host, response } = createHost("req-abc.123");

    filter.catch(new Error("database exploded"), host);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({
      type: "about:blank",
      title: "Internal Server Error",
      status: 500,
      code: "INTERNAL_ERROR",
      detail: "An unexpected error occurred.",
      traceId: "req-abc.123",
    });
  });

  it("keeps a 5xx HTTP status and hides the original body", () => {
    const { host, response } = createHost("req-abc.123");

    filter.catch(
      new ServiceUnavailableException({
        database: { host: "db-internal-7" },
      }),
      host,
    );

    expect(response.status).toHaveBeenCalledWith(503);
    expect(response.json).toHaveBeenCalledWith({
      type: "about:blank",
      title: "Service Unavailable",
      status: 503,
      code: "HTTP_503",
      detail: "An unexpected error occurred.",
      traceId: "req-abc.123",
    });
  });

  it("creates a trace id when the incoming request id is unsafe", () => {
    const { host, response } = createHost("a b");

    filter.catch(new OrganizationSlugTakenError(), host);

    const body = response.json.mock.calls[0]?.[0] as { traceId: string };
    expect(body.traceId).not.toBe("a b");
    expect(body.traceId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
  });
});
