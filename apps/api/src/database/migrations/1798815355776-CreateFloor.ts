import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateFloor1798815355776 implements MigrationInterface {
  name = "CreateFloor1798815355776";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "floors" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "organization_id" uuid NOT NULL, "branch_id" uuid NOT NULL, "name" character varying(120) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_floors_branch_id_name" UNIQUE ("branch_id", "name"), CONSTRAINT "PK_dae78234002afa84842d3a08ee0" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_floors_organization_id" ON "floors"  ("organization_id") `,
    );
    await queryRunner.query(
      `ALTER TABLE "floors" ADD CONSTRAINT "FK_2efdb57f9ff405631692d5f7f85" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "floors" ADD CONSTRAINT "FK_c05cb9d5c09c0358a2e2d41a7d9" FOREIGN KEY ("branch_id") REFERENCES "branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "floors" DROP CONSTRAINT "FK_c05cb9d5c09c0358a2e2d41a7d9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "floors" DROP CONSTRAINT "FK_2efdb57f9ff405631692d5f7f85"`,
    );
    await queryRunner.query(`DROP INDEX "public"."IDX_floors_organization_id"`);
    await queryRunner.query(`DROP TABLE "floors"`);
  }
}
