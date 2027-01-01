import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Branch } from "./entities/branch.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Branch])],
})
export class BranchesModule {}
