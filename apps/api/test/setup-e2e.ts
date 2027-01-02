import { resolve } from "node:path";
import { DataSource } from "typeorm";
import {
  TEST_DATABASE_URL,
  assertTestDatabaseUrl,
  ensureTestDatabase,
} from "./test-database.js";

export default async function setup() {
  process.env.NODE_ENV = "test";
  process.env.DATABASE_URL = TEST_DATABASE_URL;
  process.env.PORT ??= "3001";
  process.env.CORS_ORIGIN ??= "http://localhost:3000";

  assertTestDatabaseUrl(process.env.DATABASE_URL);
  await ensureTestDatabase();

  const dataSource = new DataSource({
    type: "postgres",
    url: TEST_DATABASE_URL,
    migrations: [
      resolve(import.meta.dirname, "../dist/database/migrations/*.js"),
    ],
    synchronize: false,
    migrationsRun: false,
  });

  await dataSource.initialize();
  await dataSource.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
  await dataSource.runMigrations();
  await dataSource.destroy();
}
