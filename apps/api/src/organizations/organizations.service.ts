import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import type { CreateOrganizationInput } from "./schemas/create-organization.schema.js";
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

  async create(input: CreateOrganizationInput) {
    const existing = await this.organizations.findOne({
      where: { portalSlug: input.portalSlug },
    });

    if (existing) {
      throw new ConflictException("Portal slug already exists");
    }

    const organization = this.organizations.create(input);
    return this.organizations.save(organization);
  }
}
