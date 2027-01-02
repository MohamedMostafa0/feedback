import { MigrationInterface, QueryRunner } from "typeorm";

export class DropFloorOrganizationId1798818870836 implements MigrationInterface {
  name = "DropFloorOrganizationId1798818870836";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "floors" DROP CONSTRAINT "FK_2efdb57f9ff405631692d5f7f85"`,
    );
    await queryRunner.query(`DROP INDEX "public"."IDX_floors_organization_id"`);
    await queryRunner.query(
      `ALTER TABLE "floors" DROP COLUMN "organization_id"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "floors" ADD "organization_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_floors_organization_id" ON "floors" USING btree ("organization_id") `,
    );
    await queryRunner.query(
      `ALTER TABLE "floors" ADD CONSTRAINT "FK_2efdb57f9ff405631692d5f7f85" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
