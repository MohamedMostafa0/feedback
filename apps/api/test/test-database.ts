import { Client } from "pg";

export const TEST_DATABASE_NAME = "feedback_test";
export const TEST_DATABASE_URL =
  "postgres://feedback:feedback@localhost:5432/feedback_test";
export const ADMIN_DATABASE_URL =
  "postgres://feedback:feedback@localhost:5432/postgres";

export function assertTestDatabaseUrl(url: string) {
  if (!url.includes(`/${TEST_DATABASE_NAME}`)) {
    throw new Error(
      `HTTP tests must use ${TEST_DATABASE_NAME}, received ${url}`,
    );
  }
}

export async function ensureTestDatabase() {
  const client = new Client({ connectionString: ADMIN_DATABASE_URL });
  await client.connect();

  try {
    const existing = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [TEST_DATABASE_NAME],
    );

    if (existing.rowCount === 0) {
      await client.query(`CREATE DATABASE ${TEST_DATABASE_NAME}`);
    }
  } finally {
    await client.end();
  }
}

export async function resetTestDatabase() {
  assertTestDatabaseUrl(TEST_DATABASE_URL);
  const client = new Client({ connectionString: TEST_DATABASE_URL });
  await client.connect();

  try {
    await client.query("DELETE FROM places");
    await client.query(
      'DELETE FROM place_types WHERE "organization_id" IS NOT NULL',
    );
    await client.query("DELETE FROM branches");
    await client.query("DELETE FROM organizations");
  } finally {
    await client.end();
  }
}
