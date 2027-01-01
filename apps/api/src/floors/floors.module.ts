import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Floor } from "./entities/floor.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Floor])],
})
export class FloorsModule {}
