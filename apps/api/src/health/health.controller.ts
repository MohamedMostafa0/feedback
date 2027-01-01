import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { successResponseSchema } from "../common/swagger/success-response.js";
import { HealthService } from "./health.service.js";

@ApiTags("health")
@Controller("health")
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOkResponse({
    schema: successResponseSchema({
      type: "object",
      properties: {
        status: { type: "string", example: "ok" },
        database: { type: "string", example: "up" },
      },
    }),
  })
  check() {
    return this.healthService.check();
  }
}
