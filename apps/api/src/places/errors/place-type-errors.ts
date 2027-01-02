import {
  ConflictError,
  ValidationError,
} from "../../common/errors/common-errors.js";
import type { FieldError } from "../../common/errors/problem-details.js";

export const PLACE_TYPE_ERROR_CODES = {
  PLACE_TYPE_INVALID: "PLACE_TYPE_INVALID",
  PLACE_TYPE_NAME_TAKEN: "PLACE_TYPE_NAME_TAKEN",
} as const;

export class PlaceTypeInvalidError extends ValidationError {
  constructor(errors?: FieldError[]) {
    super(
      PLACE_TYPE_ERROR_CODES.PLACE_TYPE_INVALID,
      "Place type data is invalid.",
      errors,
    );
  }
}

export class PlaceTypeNameTakenError extends ConflictError {
  constructor() {
    super(
      PLACE_TYPE_ERROR_CODES.PLACE_TYPE_NAME_TAKEN,
      "Place type name already exists in this organization.",
    );
  }
}
