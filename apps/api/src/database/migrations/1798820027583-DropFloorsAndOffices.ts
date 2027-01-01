import { MigrationInterface, QueryRunner } from "typeorm";

export class DropFloorsAndOffices1798820027583 implements MigrationInterface {
  name = "DropFloorsAndOffices1798820027583";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "offices" DROP CONSTRAINT "FK_54865080d40f099971b4a2b8c14"`,
    );
    await queryRunner.query(`DROP TABLE "offices"`);
    await queryRunner.query(
      `ALTER TABLE "floors" DROP CONSTRAINT "FK_c05cb9d5c09c0358a2e2d41a7d9"`,
    );
    await queryRunner.query(`DROP TABLE "floors"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "floors" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "branch_id" uuid NOT NULL, "name" character varying(120) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_floors_branch_id_name" UNIQUE ("branch_id", "name"), CONSTRAINT "PK_dae78234002afa84842d3a08ee0" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "floors" ADD CONSTRAINT "FK_c05cb9d5c09c0358a2e2d41a7d9" FOREIGN KEY ("branch_id") REFERENCES "branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `CREATE TABLE "offices" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "floor_id" uuid NOT NULL, "name" character varying(120) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_offices_floor_id_name" UNIQUE ("floor_id", "name"), CONSTRAINT "PK_1ea41502c6dddcec44ad9fcbbb3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "offices" ADD CONSTRAINT "FK_54865080d40f099971b4a2b8c14" FOREIGN KEY ("floor_id") REFERENCES "floors"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
