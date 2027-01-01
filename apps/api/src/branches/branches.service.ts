import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { z } from "zod";
import { zodFieldErrors } from "../common/errors/zod-field-errors.js";
import { Organization } from "../organizations/entities/organization.entity.js";
import {
  BranchInvalidError,
  BranchNameTakenError,
  OrganizationIdInvalidError,
  OrganizationNotFoundError,
} from "./errors/branch-errors.js";
import { createBranchSchema } from "./schemas/create-branch.schema.js";
import { Branch } from "./entities/branch.entity.js";

const organizationIdSchema = z.uuid();

@Injectable()
export class BranchesService {
  constructor(
    @InjectRepository(Branch)
    private readonly branches: Repository<Branch>,
    @InjectRepository(Organization)
    private readonly organizations: Repository<Organization>,
  ) {}

  async findAll(organizationId: string) {
    const parsedOrganizationId = this.parseOrganizationId(organizationId);
    await this.requireOrganization(parsedOrganizationId);

    return this.branches.find({
      where: { organizationId: parsedOrganizationId },
      order: { createdAt: "DESC" },
    });
  }

  async create(organizationId: string, body: unknown) {
    const parsedOrganizationId = this.parseOrganizationId(organizationId);
    const parsed = createBranchSchema.safeParse(body);

    if (!parsed.success) {
      throw new BranchInvalidError(zodFieldErrors(parsed.error));
    }

    await this.requireOrganization(parsedOrganizationId);

    const existing = await this.branches.findOne({
      where: { organizationId: parsedOrganizationId, name: parsed.data.name },
    });

    if (existing) {
      throw new BranchNameTakenError();
    }

    const branch = this.branches.create({
      organizationId: parsedOrganizationId,
      name: parsed.data.name,
    });

    return this.branches.save(branch);
  }

  private parseOrganizationId(organizationId: string) {
    const parsed = organizationIdSchema.safeParse(organizationId);

    if (!parsed.success) {
      throw new OrganizationIdInvalidError();
    }

    return parsed.data;
  }

  private async requireOrganization(organizationId: string) {
    const organization = await this.organizations.findOne({
      where: { id: organizationId },
    });

    if (!organization) {
      throw new OrganizationNotFoundError();
    }
  }
}
