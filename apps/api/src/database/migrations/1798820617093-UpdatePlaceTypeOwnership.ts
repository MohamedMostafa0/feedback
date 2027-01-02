import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatePlaceTypeOwnership1798820617093 implements MigrationInterface {
  name = "UpdatePlaceTypeOwnership1798820617093";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "place_types" ADD "code" character varying(80)`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" DROP CONSTRAINT "FK_2ed62274dd974975c6e65a74164"`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" DROP CONSTRAINT "UQ_place_types_organization_id_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" ALTER COLUMN "organization_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "UQ_place_types_system_code" ON "place_types"  ("code") WHERE "is_system" = true`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" ADD CONSTRAINT "CHK_place_types_system_or_custom" CHECK (("is_system" = true AND "organization_id" IS NULL AND "code" IS NOT NULL) OR ("is_system" = false AND "organization_id" IS NOT NULL AND "code" IS NULL))`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" ADD CONSTRAINT "UQ_place_types_organization_id_name" UNIQUE ("organization_id", "name")`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" ADD CONSTRAINT "FK_2ed62274dd974975c6e65a74164" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "place_types" DROP CONSTRAINT "FK_2ed62274dd974975c6e65a74164"`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" DROP CONSTRAINT "UQ_place_types_organization_id_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" DROP CONSTRAINT "CHK_place_types_system_or_custom"`,
    );
    await queryRunner.query(`DROP INDEX "public"."UQ_place_types_system_code"`);
    await queryRunner.query(
      `ALTER TABLE "place_types" ALTER COLUMN "organization_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" ADD CONSTRAINT "UQ_place_types_organization_id_name" UNIQUE ("organization_id", "name")`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" ADD CONSTRAINT "FK_2ed62274dd974975c6e65a74164" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(`ALTER TABLE "place_types" DROP COLUMN "code"`);
  }
}
