import { MigrationInterface, QueryRunner } from "typeorm";

export class SeedSystemPlaceTypes1798820624644 implements MigrationInterface {
  name = "SeedSystemPlaceTypes1798820624644";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "place_types" ("id", "organization_id", "code", "name", "is_system")
      VALUES
        ('11111111-1111-4111-8111-111111111111', NULL, 'floor', 'Floor', true),
        ('22222222-2222-4222-8222-222222222222', NULL, 'office', 'Office', true)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM "place_types"
      WHERE "id" IN (
        '11111111-1111-4111-8111-111111111111',
        '22222222-2222-4222-8222-222222222222'
      )
    `);
  }
}
