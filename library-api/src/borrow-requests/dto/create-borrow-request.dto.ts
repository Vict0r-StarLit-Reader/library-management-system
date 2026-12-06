import { BorrowStatus } from '../../../generated/prisma/client.js';
import { IsDateString, IsEnum, IsInt, IsOptional } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}

export class UpdateBorrowStatusDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsDateString()
  returnDate?: string;
}