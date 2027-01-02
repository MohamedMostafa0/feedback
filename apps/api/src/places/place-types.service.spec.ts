import { beforeEach, describe, expect, it, vi } from "vitest";
import { IsNull, type Repository } from "typeorm";
import {
  OrganizationIdInvalidError,
  OrganizationNotFoundError,
} from "../organizations/errors/organization-errors.js";
import { OrganizationsService } from "../organizations/organizations.service.js";
import { PlaceType } from "./entities/place-type.entity.js";
import {
  PlaceTypeInvalidError,
  PlaceTypeNameTakenError,
} from "./errors/place-type-errors.js";
import { PlaceTypesService } from "./place-types.service.js";

const organizationId = "11111111-1111-4111-8111-111111111111";

describe("PlaceTypesService", () => {
  const placeTypes = {
    find: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  };
  const organizationsService = {
    parseId: vi.fn(),
    requireById: vi.fn(),
  };

  let service: PlaceTypesService;

  beforeEach(() => {
    vi.resetAllMocks();
    service = new PlaceTypesService(
      placeTypes as unknown as Repository<PlaceType>,
      organizationsService as unknown as OrganizationsService,
    );
  });

  it("returns system types and the organization custom types", async () => {
    const rows = [{ id: "type-1", name: "Floor", isSystem: true }];
    organizationsService.requireById.mockResolvedValue({ id: organizationId });
    placeTypes.find.mockResolvedValue(rows);

    await expect(service.findAll(organizationId)).resolves.toBe(rows);
    expect(placeTypes.find).toHaveBeenCalledWith({
      where: [
        { isSystem: true, organizationId: IsNull() },
        { isSystem: false, organizationId },
      ],
      order: { isSystem: "DESC", name: "ASC" },
    });
  });

  it("rejects an invalid organization id", async () => {
    organizationsService.requireById.mockRejectedValue(
      new OrganizationIdInvalidError(),
    );

    await expect(service.findAll("not-a-uuid")).rejects.toBeInstanceOf(
      OrganizationIdInvalidError,
    );
  });

  it("rejects a missing organization", async () => {
    organizationsService.requireById.mockRejectedValue(
      new OrganizationNotFoundError(),
    );

    await expect(service.findAll(organizationId)).rejects.toBeInstanceOf(
      OrganizationNotFoundError,
    );
  });

  it("creates a custom place type", async () => {
    const saved = {
      id: "type-2",
      organizationId,
      name: "Court",
      isSystem: false,
      code: null,
    };
    organizationsService.requireById.mockResolvedValue({ id: organizationId });
    placeTypes.findOne.mockResolvedValue(null);
    placeTypes.create.mockReturnValue(saved);
    placeTypes.save.mockResolvedValue(saved);

    await expect(
      service.create(organizationId, { name: "Court" }),
    ).resolves.toEqual(saved);
    expect(placeTypes.create).toHaveBeenCalledWith({
      organizationId,
      name: "Court",
      isSystem: false,
      code: null,
    });
  });

  it("rejects invalid place type data", async () => {
    organizationsService.parseId.mockReturnValue(organizationId);

    await expect(
      service.create(organizationId, { name: "" }),
    ).rejects.toBeInstanceOf(PlaceTypeInvalidError);
  });

  it("rejects a duplicate custom place type name", async () => {
    organizationsService.requireById.mockResolvedValue({ id: organizationId });
    placeTypes.findOne.mockResolvedValue({ id: "existing" });

    await expect(
      service.create(organizationId, { name: "Court" }),
    ).rejects.toBeInstanceOf(PlaceTypeNameTakenError);
  });
});
