import { ConfigService } from "@nestjs/config";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { AppModule } from "../src/app.module.js";
import { configureApp } from "../src/configure-app.js";
import { assertTestDatabaseUrl, resetTestDatabase } from "./test-database.js";

describe("HTTP API", () => {
  let app: Awaited<ReturnType<typeof createApp>>;

  async function createApp() {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    const nestApp = moduleRef.createNestApplication();
    const config = nestApp.get(ConfigService);
    assertTestDatabaseUrl(config.getOrThrow<string>("DATABASE_URL"));
    configureApp(nestApp, config);
    await nestApp.init();
    return nestApp;
  }

  beforeAll(async () => {
    app = await createApp();
  });

  beforeEach(async () => {
    await resetTestDatabase();
  });

  afterAll(async () => {
    await app?.close();
  });

  it("returns the health success envelope", async () => {
    const response = await request(app.getHttpServer()).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: { status: "ok", database: "up" },
    });
  });

  it("returns an empty organization list", async () => {
    const response = await request(app.getHttpServer()).get("/organizations");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ success: true, data: [] });
  });

  it("creates an organization and lists it", async () => {
    const created = await request(app.getHttpServer())
      .post("/organizations")
      .send({ name: "Three Seven", portalSlug: "three-seven" });

    expect(created.status).toBe(201);
    expect(created.body.success).toBe(true);
    expect(created.body.data).toMatchObject({
      name: "Three Seven",
      portalSlug: "three-seven",
    });

    const listed = await request(app.getHttpServer()).get("/organizations");
    expect(listed.body.data).toHaveLength(1);
  });

  it("rejects invalid organization data with problem details", async () => {
    const response = await request(app.getHttpServer())
      .post("/organizations")
      .send({});

    expect(response.status).toBe(422);
    expect(response.headers["content-type"]).toMatch(
      /application\/problem\+json/,
    );
    expect(response.body).toMatchObject({
      status: 422,
      code: "ORGANIZATION_INVALID",
      detail: "Organization data is invalid.",
    });
    expect(response.body.traceId).toEqual(expect.any(String));
  });

  it("rejects an invalid organization id when listing branches", async () => {
    const response = await request(app.getHttpServer()).get(
      "/organizations/123/branches",
    );

    expect(response.status).toBe(422);
    expect(response.body).toMatchObject({
      status: 422,
      code: "ORGANIZATION_ID_INVALID",
      detail: "Organization id is invalid.",
    });
  });
});
