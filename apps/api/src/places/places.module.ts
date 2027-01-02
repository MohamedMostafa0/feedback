import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OrganizationsModule } from "../organizations/organizations.module.js";
import { PlaceType } from "./entities/place-type.entity.js";
import { Place } from "./entities/place.entity.js";
import { PlaceTypesController } from "./place-types.controller.js";
import { PlaceTypesService } from "./place-types.service.js";

@Module({
  imports: [TypeOrmModule.forFeature([PlaceType, Place]), OrganizationsModule],
  controllers: [PlaceTypesController],
  providers: [PlaceTypesService],
})
export class PlacesModule {}
