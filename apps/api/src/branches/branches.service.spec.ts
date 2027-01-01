import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Repository } from "typeorm";
import { Organization } from "../organizations/entities/organization.entity.js";
import { Branch } from "./entities/branch.entity.js";
import {
  BranchInvalidError,
  BranchNameTakenError,
  OrganizationIdInvalidError,
  OrganizationNotFoundError,
} from "./errors/branch-errors.js";
import { BranchesService } from "./branches.service.js";

const organizationId = "11111111-1111-4111-8111-111111111111";

describe("BranchesService", () => {
  const branches = {
    find: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  };
  const organizations = {
    findOne: vi.fn(),
  };

  let service: BranchesService;

  beforeEach(() => {
    vi.resetAllMocks();
    service = new BranchesService(
      branches as unknown as Repository<Branch>,
      organizations as unknown as Repository<Organization>,
    );
  });

  it("returns branches for an existing organization", async () => {
    const rows = [{ id: "branch-1", name: "Downtown" }];
    organizations.findOne.mockResolvedValue({ id: organizationId });
    branches.find.mockResolvedValue(rows);

    await expect(service.findAll(organizationId)).resolves.toBe(rows);
    expect(branches.find).toHaveBeenCalledWith({
      where: { organizationId },
      order: { createdAt: "DESC" },
    });
  });

  it("rejects an invalid organization id", async () => {
    await expect(service.findAll("not-a-uuid")).rejects.toBeInstanceOf(
      OrganizationIdInvalidError,
    );
    expect(organizations.findOne).not.toHaveBeenCalled();
  });

  it("rejects a missing organization", async () => {
    organizations.findOne.mockResolvedValue(null);

    await expect(service.findAll(organizationId)).rejects.toBeInstanceOf(
      OrganizationNotFoundError,
    );
  });

  it("creates a branch from valid input", async () => {
    const saved = { id: "branch-1", organizationId, name: "Downtown" };
    organizations.findOne.mockResolvedValue({ id: organizationId });
    branches.findOne.mockResolvedValue(null);
    branches.create.mockReturnValue({ organizationId, name: "Downtown" });
    branches.save.mockResolvedValue(saved);

    await expect(
      service.create(organizationId, { name: "Downtown" }),
    ).resolves.toEqual(saved);
    expect(branches.create).toHaveBeenCalledWith({
      organizationId,
      name: "Downtown",
    });
  });

  it("rejects invalid branch data", async () => {
    await expect(
      service.create(organizationId, { name: "" }),
    ).rejects.toBeInstanceOf(BranchInvalidError);
    expect(branches.save).not.toHaveBeenCalled();
  });

  it("rejects a duplicate branch name", async () => {
    organizations.findOne.mockResolvedValue({ id: organizationId });
    branches.findOne.mockResolvedValue({ id: "existing" });

    await expect(
      service.create(organizationId, { name: "Downtown" }),
    ).rejects.toBeInstanceOf(BranchNameTakenError);
    expect(branches.save).not.toHaveBeenCalled();
  });
});
