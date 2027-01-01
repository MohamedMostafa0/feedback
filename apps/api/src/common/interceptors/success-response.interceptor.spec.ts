import type { CallHandler, ExecutionContext } from "@nestjs/common";
import { firstValueFrom, of } from "rxjs";
import { describe, expect, it } from "vitest";
import { SuccessResponseInterceptor } from "./success-response.interceptor.js";

describe("SuccessResponseInterceptor", () => {
  const interceptor = new SuccessResponseInterceptor();
  const context = {} as ExecutionContext;

  it("wraps a resource in the success envelope", async () => {
    const next = {
      handle: () => of({ id: "org-1", name: "Three Seven" }),
    } as CallHandler;

    await expect(
      firstValueFrom(interceptor.intercept(context, next)),
    ).resolves.toEqual({
      success: true,
      data: { id: "org-1", name: "Three Seven" },
    });
  });

  it("wraps a list in the success envelope", async () => {
    const next = {
      handle: () => of([]),
    } as CallHandler;

    await expect(
      firstValueFrom(interceptor.intercept(context, next)),
    ).resolves.toEqual({
      success: true,
      data: [],
    });
  });
});
