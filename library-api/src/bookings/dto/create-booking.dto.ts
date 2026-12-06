import { IsInt, IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsString()
  @IsNotEmpty()
  date: string; // e.g. "2026-12-10"

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'startTime must be in HH:MM 24-hour format',
  })
  startTime: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'endTime must be in HH:MM 24-hour format',
  })
  endTime: string;
}