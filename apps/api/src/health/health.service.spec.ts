import { beforeEach, describe, expect, it, vi } from "vitest";
import type { DataSource } from "typeorm";
import { HealthService } from "./health.service.js";

describe("HealthService", () => {
  const dataSource = {
    query: vi.fn(),
  };

  let service: HealthService;

  beforeEach(() => {
    vi.resetAllMocks();
    service = new HealthService(dataSource as unknown as DataSource);
  });

  it("reports ok when the database answers", async () => {
    dataSource.query.mockResolvedValue([{ "?column?": 1 }]);

    await expect(service.check()).resolves.toEqual({
      status: "ok",
      database: "up",
    });
    expect(dataSource.query).toHaveBeenCalledWith("SELECT 1");
  });
});
