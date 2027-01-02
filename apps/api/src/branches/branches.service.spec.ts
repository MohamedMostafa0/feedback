import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Repository } from "typeorm";
import {
  OrganizationIdInvalidError,
  OrganizationNotFoundError,
} from "../organizations/errors/organization-errors.js";
import { OrganizationsService } from "../organizations/organizations.service.js";
import { Branch } from "./entities/branch.entity.js";
import {
  BranchInvalidError,
  BranchNameTakenError,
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
  const organizationsService = {
    parseId: vi.fn(),
    requireById: vi.fn(),
  };

  let service: BranchesService;

  beforeEach(() => {
    vi.resetAllMocks();
    service = new BranchesService(
      branches as unknown as Repository<Branch>,
      organizationsService as unknown as OrganizationsService,
    );
  });

  it("returns branches for an existing organization", async () => {
    const rows = [{ id: "branch-1", name: "Downtown" }];
    organizationsService.requireById.mockResolvedValue({ id: organizationId });
    branches.find.mockResolvedValue(rows);

    await expect(service.findAll(organizationId)).resolves.toBe(rows);
    expect(branches.find).toHaveBeenCalledWith({
      where: { organizationId },
      order: { createdAt: "DESC" },
    });
  });

  it("rejects an invalid organization id", async () => {
    organizationsService.requireById.mockRejectedValue(
      new OrganizationIdInvalidError(),
    );

    await expect(service.findAll("not-a-uuid")).rejects.toBeInstanceOf(
      OrganizationIdInvalidError,
    );
    expect(branches.find).not.toHaveBeenCalled();
  });

  it("rejects a missing organization", async () => {
    organizationsService.requireById.mockRejectedValue(
      new OrganizationNotFoundError(),
    );

    await expect(service.findAll(organizationId)).rejects.toBeInstanceOf(
      OrganizationNotFoundError,
    );
  });

  it("creates a branch from valid input", async () => {
    const saved = { id: "branch-1", organizationId, name: "Downtown" };
    organizationsService.requireById.mockResolvedValue({ id: organizationId });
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
    organizationsService.parseId.mockReturnValue(organizationId);

    await expect(
      service.create(organizationId, { name: "" }),
    ).rejects.toBeInstanceOf(BranchInvalidError);
    expect(branches.save).not.toHaveBeenCalled();
  });

  it("rejects a duplicate branch name", async () => {
    organizationsService.requireById.mockResolvedValue({ id: organizationId });
    branches.findOne.mockResolvedValue({ id: "existing" });

    await expect(
      service.create(organizationId, { name: "Downtown" }),
    ).rejects.toBeInstanceOf(BranchNameTakenError);
    expect(branches.save).not.toHaveBeenCalled();
  });
});
