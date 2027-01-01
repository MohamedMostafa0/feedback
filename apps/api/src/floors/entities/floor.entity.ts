import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from "typeorm";
import { Branch } from "../../branches/entities/branch.entity.js";

@Entity({ name: "floors" })
@Unique("UQ_floors_branch_id_name", ["branchId", "name"])
export class Floor {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "branch_id", type: "uuid" })
  branchId!: string;

  @ManyToOne(() => Branch, { nullable: false })
  @JoinColumn({ name: "branch_id" })
  branch!: Branch;

  @Column({ type: "varchar", length: 120 })
  name!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
