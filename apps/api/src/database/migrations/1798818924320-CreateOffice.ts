import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateOffice1798818924320 implements MigrationInterface {
  name = "CreateOffice1798818924320";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "offices" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "floor_id" uuid NOT NULL, "name" character varying(120) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_offices_floor_id_name" UNIQUE ("floor_id", "name"), CONSTRAINT "PK_1ea41502c6dddcec44ad9fcbbb3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "offices" ADD CONSTRAINT "FK_54865080d40f099971b4a2b8c14" FOREIGN KEY ("floor_id") REFERENCES "floors"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "offices" DROP CONSTRAINT "FK_54865080d40f099971b4a2b8c14"`,
    );
    await queryRunner.query(`DROP TABLE "offices"`);
  }
}
