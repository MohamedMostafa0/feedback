export interface FieldError {
  field?: string;
  code: string;
  message?: string;
}

export interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  code: string;
  detail: string;
  traceId: string;
  errors?: FieldError[];
}

type RequestLike = {
  headers?: Record<string, string | string[] | undefined>;
};

export function resolveTraceId(request: RequestLike) {
  const incoming = request.headers?.["x-request-id"];
  const value = Array.isArray(incoming) ? incoming[0] : incoming;

  return value && /^[\w.-]{1,128}$/.test(value) ? value : crypto.randomUUID();
}

export const PROBLEM_CONTENT_TYPE = "application/problem+json";

export function problemTypeFor(code: string) {
  return `urn:problem-type:${code.toLowerCase().replace(/_/g, "-")}`;
}
