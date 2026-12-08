import 'dotenv/config';
import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { jest } from '@jest/globals';
import { PrismaService } from '../prisma/prisma.service.js';
import { BookingsService } from './bookings.service.js';

describe('BookingsService', () => {
  let service: BookingsService;
  let prisma: {
    booking: {
      findFirst: jest.Mock;
      create: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      booking: {
        findFirst: jest.fn(),
        create: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  it('throws ConflictException when the space is already booked for an overlapping time', async () => {
    prisma.booking.findFirst.mockResolvedValue({
      id: 1,
      spaceId: 2,
      date: '2026-12-15',
      startTime: '10:00',
      endTime: '12:00',
    });

    await expect(
      service.create(1, {
        spaceId: 2,
        date: '2026-12-15',
        startTime: '11:00',
        endTime: '13:00',
      }),
    ).rejects.toThrow(ConflictException);

    expect(prisma.booking.create).not.toHaveBeenCalled();
  });

  it('creates a booking when no conflicting reservation exists', async () => {
    prisma.booking.findFirst.mockResolvedValue(null);
    const createdBooking = {
      id: 2,
      userId: 1,
      spaceId: 2,
      date: '2026-12-15',
      startTime: '14:00',
      endTime: '16:00',
    };
    prisma.booking.create.mockResolvedValue(createdBooking);

    const result = await service.create(1, {
      spaceId: 2,
      date: '2026-12-15',
      startTime: '14:00',
      endTime: '16:00',
    });

    expect(prisma.booking.create).toHaveBeenCalledTimes(1);
    expect(result).toEqual(createdBooking);
  });
});