import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PlaceType } from "./entities/place-type.entity.js";
import { Place } from "./entities/place.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([PlaceType, Place])],
})
export class PlacesModule {}
