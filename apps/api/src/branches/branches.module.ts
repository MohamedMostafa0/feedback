import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Organization } from "../organizations/entities/organization.entity.js";
import { BranchesController } from "./branches.controller.js";
import { BranchesService } from "./branches.service.js";
import { Branch } from "./entities/branch.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Branch, Organization])],
  controllers: [BranchesController],
  providers: [BranchesService],
})
export class BranchesModule {}
