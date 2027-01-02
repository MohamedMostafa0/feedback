import { MigrationInterface, QueryRunner } from "typeorm";

export class DropBranchOrganizationIdIndex1798815173799 implements MigrationInterface {
  name = "DropBranchOrganizationIdIndex1798815173799";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_branches_organization_id_id"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE INDEX "IDX_branches_organization_id_id" ON "branches" USING btree ("id", "organization_id") `,
    );
  }
}
