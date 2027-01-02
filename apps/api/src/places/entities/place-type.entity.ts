import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from "typeorm";
import { Organization } from "../../organizations/entities/organization.entity.js";

@Entity({ name: "place_types" })
@Unique("UQ_place_types_organization_id_name", ["organizationId", "name"])
@Index("UQ_place_types_system_code", ["code"], {
  unique: true,
  where: '"is_system" = true',
})
@Check(
  "CHK_place_types_system_or_custom",
  `("is_system" = true AND "organization_id" IS NULL AND "code" IS NOT NULL) OR ("is_system" = false AND "organization_id" IS NOT NULL AND "code" IS NULL)`,
)
export class PlaceType {
  @ApiProperty({ format: "uuid" })
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ApiPropertyOptional({ format: "uuid", nullable: true })
  @Column({ name: "organization_id", type: "uuid", nullable: true })
  organizationId!: string | null;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: "organization_id" })
  organization!: Organization | null;

  @ApiPropertyOptional({ nullable: true })
  @Column({ type: "varchar", length: 80, nullable: true })
  code!: string | null;

  @ApiProperty()
  @Column({ type: "varchar", length: 120 })
  name!: string;

  @ApiProperty()
  @Column({ name: "is_system", type: "boolean", default: false })
  isSystem!: boolean;

  @ApiProperty()
  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @ApiProperty()
  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt!: Date;
}
