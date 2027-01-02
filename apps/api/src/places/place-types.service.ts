import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { IsNull, Repository } from "typeorm";
import { zodFieldErrors } from "../common/errors/zod-field-errors.js";
import { OrganizationsService } from "../organizations/organizations.service.js";
import {
  PlaceTypeInvalidError,
  PlaceTypeNameTakenError,
} from "./errors/place-type-errors.js";
import { PlaceType } from "./entities/place-type.entity.js";
import { createPlaceTypeSchema } from "./schemas/create-place-type.schema.js";

@Injectable()
export class PlaceTypesService {
  constructor(
    @InjectRepository(PlaceType)
    private readonly placeTypes: Repository<PlaceType>,
    private readonly organizationsService: OrganizationsService,
  ) {}

  async findAll(organizationId: string) {
    const organization =
      await this.organizationsService.requireById(organizationId);

    return this.placeTypes.find({
      where: [
        { isSystem: true, organizationId: IsNull() },
        { isSystem: false, organizationId: organization.id },
      ],
      order: { isSystem: "DESC", name: "ASC" },
    });
  }

  async create(organizationId: string, body: unknown) {
    this.organizationsService.parseId(organizationId);
    const parsed = createPlaceTypeSchema.safeParse(body);

    if (!parsed.success) {
      throw new PlaceTypeInvalidError(zodFieldErrors(parsed.error));
    }

    const organization =
      await this.organizationsService.requireById(organizationId);

    const existing = await this.placeTypes.findOne({
      where: {
        organizationId: organization.id,
        name: parsed.data.name,
      },
    });

    if (existing) {
      throw new PlaceTypeNameTakenError();
    }

    const placeType = this.placeTypes.create({
      organizationId: organization.id,
      name: parsed.data.name,
      isSystem: false,
      code: null,
    });

    return this.placeTypes.save(placeType);
  }
}
