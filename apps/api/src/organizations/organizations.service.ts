import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { uuidSchema } from "@repo/validation";
import { zodFieldErrors } from "../common/errors/zod-field-errors.js";
import {
  OrganizationIdInvalidError,
  OrganizationInvalidError,
  OrganizationNotFoundError,
  OrganizationSlugTakenError,
} from "./errors/organization-errors.js";
import { createOrganizationSchema } from "./schemas/create-organization.schema.js";
import { Organization } from "./entities/organization.entity.js";

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private readonly organizations: Repository<Organization>,
  ) {}

  findAll() {
    return this.organizations.find({
      order: { createdAt: "DESC" },
    });
  }

  async create(body: unknown) {
    const parsed = createOrganizationSchema.safeParse(body);

    if (!parsed.success) {
      throw new OrganizationInvalidError(zodFieldErrors(parsed.error));
    }

    const existing = await this.organizations.findOne({
      where: { portalSlug: parsed.data.portalSlug },
    });

    if (existing) {
      throw new OrganizationSlugTakenError();
    }

    const organization = this.organizations.create(parsed.data);
    return this.organizations.save(organization);
  }

  parseId(organizationId: string) {
    const parsed = uuidSchema.safeParse(organizationId);

    if (!parsed.success) {
      throw new OrganizationIdInvalidError();
    }

    return parsed.data;
  }

  async requireById(organizationId: string) {
    const id = this.parseId(organizationId);
    const organization = await this.organizations.findOne({
      where: { id },
    });

    if (!organization) {
      throw new OrganizationNotFoundError();
    }

    return organization;
  }
}
