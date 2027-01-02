import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createTestApp } from "./create-test-app.js";
import { resetTestDatabase } from "./test-database.js";

describe("Place types HTTP API", () => {
  let app: Awaited<ReturnType<typeof createTestApp>>;

  beforeAll(async () => {
    app = await createTestApp();
  });

  beforeEach(async () => {
    await resetTestDatabase();
  });

  afterAll(async () => {
    await app?.close();
  });

  async function createOrganization() {
    const response = await request(app.getHttpServer())
      .post("/organizations")
      .send({ name: "Three Seven", portalSlug: "three-seven" });

    return response.body.data.id as string;
  }

  it("lists system place types for an organization", async () => {
    const organizationId = await createOrganization();
    const response = await request(app.getHttpServer()).get(
      `/organizations/${organizationId}/place-types`,
    );

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ code: "floor", isSystem: true }),
        expect.objectContaining({ code: "office", isSystem: true }),
      ]),
    );
  });

  it("creates a custom place type", async () => {
    const organizationId = await createOrganization();
    const created = await request(app.getHttpServer())
      .post(`/organizations/${organizationId}/place-types`)
      .send({ name: "Court" });

    expect(created.status).toBe(201);
    expect(created.body.data).toMatchObject({
      name: "Court",
      isSystem: false,
      code: null,
      organizationId,
    });
  });
});
