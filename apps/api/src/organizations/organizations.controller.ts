import { Body, Controller, Get, Post } from "@nestjs/common";
import {
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiOkResponse,
  ApiTags,
  ApiUnprocessableEntityResponse,
  getSchemaPath,
} from "@nestjs/swagger";
import { ProblemDetailsDto } from "../common/swagger/problem-details.dto.js";
import { successResponseSchema } from "../common/swagger/success-response.js";
import { zodBody } from "../common/swagger/zod-body.js";
import { Organization } from "./entities/organization.entity.js";
import { OrganizationsService } from "./organizations.service.js";
import { createOrganizationSchema } from "./schemas/create-organization.schema.js";

@ApiTags("organizations")
@ApiExtraModels(Organization)
@Controller("organizations")
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Get()
  @ApiOkResponse({
    schema: successResponseSchema({
      type: "array",
      items: { $ref: getSchemaPath(Organization) },
    }),
  })
  findAll() {
    return this.organizationsService.findAll();
  }

  @Post()
  @ApiBody(zodBody(createOrganizationSchema))
  @ApiCreatedResponse({
    schema: successResponseSchema({
      $ref: getSchemaPath(Organization),
    }),
  })
  @ApiUnprocessableEntityResponse({ type: ProblemDetailsDto })
  @ApiConflictResponse({ type: ProblemDetailsDto })
  create(@Body() body: unknown) {
    return this.organizationsService.create(body);
  }
}
