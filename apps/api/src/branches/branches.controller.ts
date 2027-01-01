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
import { BranchesService } from "./branches.service.js";
import { Branch } from "./entities/branch.entity.js";
import { createBranchSchema } from "./schemas/create-branch.schema.js";

@ApiTags("branches")
@ApiExtraModels(Branch)
@Controller("organizations/:organizationId/branches")
export class BranchesController {
  constructor(private readonly branchesService: BranchesService) {}

  @Get()
  @ApiParam({ name: "organizationId", format: "uuid" })
  @ApiOkResponse({
    schema: successResponseSchema({
      type: "array",
      items: { $ref: getSchemaPath(Branch) },
    }),
  })
  @ApiNotFoundResponse({ type: ProblemDetailsDto })
  @ApiUnprocessableEntityResponse({ type: ProblemDetailsDto })
  findAll(@Param("organizationId") organizationId: string) {
    return this.branchesService.findAll(organizationId);
  }

  @Post()
  @ApiParam({ name: "organizationId", format: "uuid" })
  @ApiBody(zodBody(createBranchSchema))
  @ApiCreatedResponse({
    schema: successResponseSchema({
      $ref: getSchemaPath(Branch),
    }),
  })
  @ApiNotFoundResponse({ type: ProblemDetailsDto })
  @ApiUnprocessableEntityResponse({ type: ProblemDetailsDto })
  @ApiConflictResponse({ type: ProblemDetailsDto })
  create(
    @Param("organizationId") organizationId: string,
    @Body() body: unknown,
  ) {
    return this.branchesService.create(organizationId, body);
  }
}
