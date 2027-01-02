import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { zodFieldErrors } from "../common/errors/zod-field-errors.js";
import { OrganizationsService } from "../organizations/organizations.service.js";
import {
  BranchInvalidError,
  BranchNameTakenError,
} from "./errors/branch-errors.js";
import { createBranchSchema } from "./schemas/create-branch.schema.js";
import { Branch } from "./entities/branch.entity.js";

@Injectable()
export class BranchesService {
  constructor(
    @InjectRepository(Branch)
    private readonly branches: Repository<Branch>,
    private readonly organizationsService: OrganizationsService,
  ) {}

  async findAll(organizationId: string) {
    const organization =
      await this.organizationsService.requireById(organizationId);

    return this.branches.find({
      where: { organizationId: organization.id },
      order: { createdAt: "DESC" },
    });
  }

  async create(organizationId: string, body: unknown) {
    this.organizationsService.parseId(organizationId);
    const parsed = createBranchSchema.safeParse(body);

    if (!parsed.success) {
      throw new BranchInvalidError(zodFieldErrors(parsed.error));
    }

    const organization =
      await this.organizationsService.requireById(organizationId);

    const existing = await this.branches.findOne({
      where: { organizationId: organization.id, name: parsed.data.name },
    });

    if (existing) {
      throw new BranchNameTakenError();
    }

    const branch = this.branches.create({
      organizationId: organization.id,
      name: parsed.data.name,
    });

    return this.branches.save(branch);
  }
}
