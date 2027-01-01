import type { ZodError } from "zod";
import type { FieldError } from "./problem-details.js";

export function zodFieldErrors(error: ZodError): FieldError[] {
  return error.issues.map((issue) => ({
    field: issue.path.join(".") || undefined,
    code: issue.code,
    message: issue.message,
  }));
}
