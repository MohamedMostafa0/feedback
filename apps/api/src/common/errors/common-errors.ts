import { AppError } from "./app-error.js";
import type { FieldError } from "./problem-details.js";

export class ValidationError extends AppError {
  constructor(
    code: string,
    detail: string,
    errors?: FieldError[],
  ) {
    super(422, "Validation failed", code, detail, errors);
  }
}

export class UnauthorizedError extends AppError {
  constructor(code: string, detail: string) {
    super(401, "Unauthorized", code, detail);
  }
}

export class ForbiddenError extends AppError {
  constructor(code: string, detail: string) {
    super(403, "Forbidden", code, detail);
  }
}

export class NotFoundError extends AppError {
  constructor(code: string, detail: string) {
    super(404, "Not found", code, detail);
  }
}

export class ConflictError extends AppError {
  constructor(code: string, detail: string) {
    super(409, "Conflict", code, detail);
  }
}
