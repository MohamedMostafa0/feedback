import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

class FieldErrorDto {
  @ApiPropertyOptional()
  field?: string;

  @ApiProperty()
  code!: string;

  @ApiPropertyOptional()
  message?: string;
}

export class ProblemDetailsDto {
  @ApiProperty()
  type!: string;

  @ApiProperty()
  title!: string;

  @ApiProperty()
  status!: number;

  @ApiProperty()
  code!: string;

  @ApiProperty()
  detail!: string;

  @ApiProperty()
  traceId!: string;

  @ApiPropertyOptional({ type: [FieldErrorDto] })
  errors?: FieldErrorDto[];
}
