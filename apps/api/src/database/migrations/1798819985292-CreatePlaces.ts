import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePlaces1798819985292 implements MigrationInterface {
  name = "CreatePlaces1798819985292";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "place_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "organization_id" uuid NOT NULL, "name" character varying(120) NOT NULL, "is_system" boolean NOT NULL DEFAULT false, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_place_types_organization_id_name" UNIQUE ("organization_id", "name"), CONSTRAINT "PK_48ffb58b97e97bd108e38cad445" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "places" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "branch_id" uuid NOT NULL, "place_type_id" uuid NOT NULL, "parent_place_id" uuid, "name" character varying(120) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_1afab86e226b4c3bc9a74465c12" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_places_branch_id" ON "places"  ("branch_id") `,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" ADD CONSTRAINT "FK_2ed62274dd974975c6e65a74164" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "places" ADD CONSTRAINT "FK_2517e44c0e70d59dc2dd10914bf" FOREIGN KEY ("branch_id") REFERENCES "branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "places" ADD CONSTRAINT "FK_26b2939dd43ec368b28ca484ffa" FOREIGN KEY ("place_type_id") REFERENCES "place_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "places" ADD CONSTRAINT "FK_1ecf0ba8946634264e7c351a276" FOREIGN KEY ("parent_place_id") REFERENCES "places"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "places" DROP CONSTRAINT "FK_1ecf0ba8946634264e7c351a276"`,
    );
    await queryRunner.query(
      `ALTER TABLE "places" DROP CONSTRAINT "FK_26b2939dd43ec368b28ca484ffa"`,
    );
    await queryRunner.query(
      `ALTER TABLE "places" DROP CONSTRAINT "FK_2517e44c0e70d59dc2dd10914bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "place_types" DROP CONSTRAINT "FK_2ed62274dd974975c6e65a74164"`,
    );
    await queryRunner.query(`DROP INDEX "public"."IDX_places_branch_id"`);
    await queryRunner.query(`DROP TABLE "places"`);
    await queryRunner.query(`DROP TABLE "place_types"`);
  }
}
