import {
  ConflictError,
  NotFoundError,
  ValidationError,
} from "../../common/errors/common-errors.js";
import type { FieldError } from "../../common/errors/problem-details.js";

export const BRANCH_ERROR_CODES = {
  ORGANIZATION_ID_INVALID: "ORGANIZATION_ID_INVALID",
  ORGANIZATION_NOT_FOUND: "ORGANIZATION_NOT_FOUND",
  BRANCH_INVALID: "BRANCH_INVALID",
  BRANCH_NAME_TAKEN: "BRANCH_NAME_TAKEN",
} as const;

export class OrganizationIdInvalidError extends ValidationError {
  constructor() {
    super(
      BRANCH_ERROR_CODES.ORGANIZATION_ID_INVALID,
      "Organization id is invalid.",
    );
  }
}

export class OrganizationNotFoundError extends NotFoundError {
  constructor() {
    super(BRANCH_ERROR_CODES.ORGANIZATION_NOT_FOUND, "Organization not found.");
  }
}

export class BranchInvalidError extends ValidationError {
  constructor(errors?: FieldError[]) {
    super(BRANCH_ERROR_CODES.BRANCH_INVALID, "Branch data is invalid.", errors);
  }
}

export class BranchNameTakenError extends ConflictError {
  constructor() {
    super(
      BRANCH_ERROR_CODES.BRANCH_NAME_TAKEN,
      "Branch name already exists in this organization.",
    );
  }
}
