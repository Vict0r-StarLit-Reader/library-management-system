import { Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  CreateBorrowRequestDto,
  UpdateBorrowStatusDto,
} from './dto/create-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({ where: { id: dto.bookId } });
    if (!book) {
      throw new NotFoundException(`Book #${dto.bookId} not found`);
    }

    const defaultDueDate = new Date();
    defaultDueDate.setDate(defaultDueDate.getDate() + 14);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : defaultDueDate,
      },
      include: { book: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        book: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });
  }

  findByUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { book: true },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowStatusDto) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) {
      throw new NotFoundException(`Borrow request #${id} not found`);
    }

    let returnDate = request.returnDate;
    let fineAmount = request.fineAmount;
    const dueDate = dto.dueDate ? new Date(dto.dueDate) : request.dueDate;

    if (dto.status === BorrowStatus.RETURNED) {
      returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
      if (dueDate) {
        fineAmount = calculateFine(dueDate, returnDate);
      }
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        dueDate,
        returnDate,
        fineAmount,
      },
      include: {
        book: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });
  }
}