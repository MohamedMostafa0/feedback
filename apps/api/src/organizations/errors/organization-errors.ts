import {
  ConflictError,
  ValidationError,
} from "../../common/errors/common-errors.js";
import type { FieldError } from "../../common/errors/problem-details.js";

export const ORGANIZATION_ERROR_CODES = {
  ORGANIZATION_INVALID: "ORGANIZATION_INVALID",
  ORGANIZATION_SLUG_TAKEN: "ORGANIZATION_SLUG_TAKEN",
} as const;

export class OrganizationInvalidError extends ValidationError {
  constructor(errors?: FieldError[]) {
    super(
      ORGANIZATION_ERROR_CODES.ORGANIZATION_INVALID,
      "Organization data is invalid.",
      errors,
    );
  }
}

export class OrganizationSlugTakenError extends ConflictError {
  constructor() {
    super(
      ORGANIZATION_ERROR_CODES.ORGANIZATION_SLUG_TAKEN,
      "Portal slug already exists.",
    );
  }
}
