import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Repository } from "typeorm";
import { Organization } from "./entities/organization.entity.js";
import {
  OrganizationInvalidError,
  OrganizationSlugTakenError,
} from "./errors/organization-errors.js";
import { OrganizationsService } from "./organizations.service.js";

describe("OrganizationsService", () => {
  const organizations = {
    find: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  };

  let service: OrganizationsService;

  beforeEach(() => {
    vi.resetAllMocks();
    service = new OrganizationsService(
      organizations as unknown as Repository<Organization>,
    );
  });

  it("returns organizations newest first", async () => {
    const rows = [{ id: "org-1", name: "Three Seven" }];
    organizations.find.mockResolvedValue(rows);

    await expect(service.findAll()).resolves.toBe(rows);
    expect(organizations.find).toHaveBeenCalledWith({
      order: { createdAt: "DESC" },
    });
  });

  it("creates an organization from valid input", async () => {
    const input = { name: "Three Seven", portalSlug: "three-seven" };
    const saved = { id: "org-1", ...input };
    organizations.findOne.mockResolvedValue(null);
    organizations.create.mockReturnValue(input);
    organizations.save.mockResolvedValue(saved);

    await expect(service.create(input)).resolves.toEqual(saved);
    expect(organizations.findOne).toHaveBeenCalledWith({
      where: { portalSlug: "three-seven" },
    });
    expect(organizations.create).toHaveBeenCalledWith(input);
  });

  it("rejects invalid organization data", async () => {
    await expect(
      service.create({ name: "", portalSlug: "Bad Slug" }),
    ).rejects.toBeInstanceOf(OrganizationInvalidError);
    expect(organizations.save).not.toHaveBeenCalled();
  });

  it("rejects a duplicate portal slug", async () => {
    organizations.findOne.mockResolvedValue({ id: "existing" });

    await expect(
      service.create({ name: "Three Seven", portalSlug: "three-seven" }),
    ).rejects.toBeInstanceOf(OrganizationSlugTakenError);
    expect(organizations.save).not.toHaveBeenCalled();
  });
});
