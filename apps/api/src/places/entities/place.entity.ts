import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Branch } from "../../branches/entities/branch.entity.js";
import { PlaceType } from "./place-type.entity.js";

@Entity({ name: "places" })
@Index("IDX_places_branch_id", ["branchId"])
export class Place {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "branch_id", type: "uuid" })
  branchId!: string;

  @ManyToOne(() => Branch, { nullable: false })
  @JoinColumn({ name: "branch_id" })
  branch!: Branch;

  @Column({ name: "place_type_id", type: "uuid" })
  placeTypeId!: string;

  @ManyToOne(() => PlaceType, { nullable: false })
  @JoinColumn({ name: "place_type_id" })
  placeType!: PlaceType;

  @Column({ name: "parent_place_id", type: "uuid", nullable: true })
  parentPlaceId!: string | null;

  @ManyToOne(() => Place, { nullable: true })
  @JoinColumn({ name: "parent_place_id" })
  parentPlace!: Place | null;

  @Column({ type: "varchar", length: 120 })
  name!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
