import { BadRequestException, Body, Controller, Get, Post } from "@nestjs/common";
import { createOrganizationSchema } from "./schemas/create-organization.schema.js";
import { OrganizationsService } from "./organizations.service.js";

@Controller("organizations")
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Get()
  findAll() {
    return this.organizationsService.findAll();
  }

  @Post()
  create(@Body() body: unknown) {
    const parsed = createOrganizationSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException("Invalid organization");
    }

    return this.organizationsService.create(parsed.data);
  }
}
