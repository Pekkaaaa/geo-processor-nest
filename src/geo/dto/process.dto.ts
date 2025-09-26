import { Type } from 'class-transformer';
import { IsArray, ArrayMinSize, ValidateNested, IsNumber, Min, Max } from 'class-validator';

export class PointDto {
  @IsNumber()
  @Min(-90)
  @Max(90)
  lat!: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  lng!: number;
}

export class ProcessRequestDto {
  @IsArray()
  @ArrayMinSize(1, { message: '`points` must be a non-empty array of coordinate objects.' })
  @ValidateNested({ each: true })
  @Type(() => PointDto)
  points!: PointDto[];
}
