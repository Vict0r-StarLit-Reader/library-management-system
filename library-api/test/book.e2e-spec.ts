import 'dotenv/config';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { Role } from '../generated/prisma/client.js';
import { jest } from '@jest/globals';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

describe('Books & Auth (e2e)', () => {
  let app: INestApplication;
  let jwtService: JwtService;

  type MockBook = {
    id: number;
    title: string;
    author: string;
    isbn: string;
    totalCopies: number;
  };

  type CreateBookArgs = {
    data: Omit<MockBook, 'id'> & { genreId: number };
  };

  const mockPrisma = {
    book: {
      findMany: jest
        .fn<(...args: unknown[]) => Promise<MockBook[]>>()
        .mockResolvedValue([
          {
            id: 1,
            title: 'Dune',
            author: 'Frank Herbert',
            isbn: '9780441172719',
            totalCopies: 3,
          },
        ]),
      count: jest
        .fn<(...args: unknown[]) => Promise<number>>()
        .mockResolvedValue(1),
      create: jest
        .fn<(args: CreateBookArgs) => Promise<MockBook>>()
        .mockImplementation(({ data }) => Promise.resolve({ id: 2, ...data })),
    },
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(mockPrisma)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();

    jwtService = moduleFixture.get<JwtService>(JwtService);
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /books returns catalog books publicly (200)', () => {
    return request(app.getHttpServer())
      .get('/books')
      .expect(200)
      .expect((res) => {
        const list = Array.isArray(res.body) ? res.body : res.body.data;
        expect(list[0].title).toBe('Dune');
      });
  });

  it('POST /books rejects unauthenticated requests (401)', () => {
    return request(app.getHttpServer())
      .post('/books')
      .send({
        title: 'Clean Code',
        author: 'Robert C. Martin',
        isbn: '9780132350884',
        totalCopies: 2,
        genreId: 1,
      })
      .expect(401);
  });

  it('POST /books rejects PATRON role (403)', () => {
    const patronToken = jwtService.sign({
      sub: 10,
      email: 'patron@test.com',
      role: Role.PATRON,
    });

    return request(app.getHttpServer())
      .post('/books')
      .set('Authorization', `Bearer ${patronToken}`)
      .send({
        title: 'Clean Code',
        author: 'Robert C. Martin',
        isbn: '9780132350884',
        totalCopies: 2,
        genreId: 1,
      })
      .expect(403);
  });

  it('POST /books allows LIBRARIAN role (201)', () => {
    const librarianToken = jwtService.sign({
      sub: 1,
      email: 'admin@test.com',
      role: Role.LIBRARIAN,
    });

    return request(app.getHttpServer())
      .post('/books')
      .set('Authorization', `Bearer ${librarianToken}`)
      .send({
        title: 'Clean Code',
        author: 'Robert C. Martin',
        isbn: '9780132350884',
        totalCopies: 2,
        genreId: 1,
      })
      .expect(201);
  });
});