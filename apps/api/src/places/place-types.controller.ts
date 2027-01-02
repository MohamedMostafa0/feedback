import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import {
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
  ApiUnprocessableEntityResponse,
  getSchemaPath,
} from "@nestjs/swagger";
import { ProblemDetailsDto } from "../common/swagger/problem-details.dto.js";
import { successResponseSchema } from "../common/swagger/success-response.js";
import { zodBody } from "../common/swagger/zod-body.js";
import { PlaceType } from "./entities/place-type.entity.js";
import { PlaceTypesService } from "./place-types.service.js";
import { createPlaceTypeSchema } from "./schemas/create-place-type.schema.js";

@ApiTags("place-types")
@ApiExtraModels(PlaceType)
@Controller("organizations/:organizationId/place-types")
export class PlaceTypesController {
  constructor(private readonly placeTypesService: PlaceTypesService) {}

  @Get()
  @ApiParam({ name: "organizationId", format: "uuid" })
  @ApiOkResponse({
    schema: successResponseSchema({
      type: "array",
      items: { $ref: getSchemaPath(PlaceType) },
    }),
  })
  @ApiNotFoundResponse({ type: ProblemDetailsDto })
  @ApiUnprocessableEntityResponse({ type: ProblemDetailsDto })
  findAll(@Param("organizationId") organizationId: string) {
    return this.placeTypesService.findAll(organizationId);
  }

  @Post()
  @ApiParam({ name: "organizationId", format: "uuid" })
  @ApiBody(zodBody(createPlaceTypeSchema))
  @ApiCreatedResponse({
    schema: successResponseSchema({
      $ref: getSchemaPath(PlaceType),
    }),
  })
  @ApiNotFoundResponse({ type: ProblemDetailsDto })
  @ApiUnprocessableEntityResponse({ type: ProblemDetailsDto })
  @ApiConflictResponse({ type: ProblemDetailsDto })
  create(
    @Param("organizationId") organizationId: string,
    @Body() body: unknown,
  ) {
    return this.placeTypesService.create(organizationId, body);
  }
}
