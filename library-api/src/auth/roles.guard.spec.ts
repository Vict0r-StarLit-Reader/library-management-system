import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { jest } from '@jest/globals';
import { Role } from '../../generated/prisma/client.js';
import { RolesGuard } from './roles.guard.js';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  beforeEach(() => {
    reflector = new Reflector();
    guard = new RolesGuard(reflector);
  });

  const createMockContext = (userRole?: Role): ExecutionContext =>
    ({
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({
          user: userRole ? { userId: 1, role: userRole } : undefined,
        }),
      }),
    }) as unknown as ExecutionContext;

  it('allows access when no @Roles metadata is set', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(undefined);
    expect(guard.canActivate(createMockContext(Role.PATRON))).toBe(true);
  });

  it('allows a LIBRARIAN when LIBRARIAN role is required', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Role.LIBRARIAN]);
    expect(guard.canActivate(createMockContext(Role.LIBRARIAN))).toBe(true);
  });

  it('blocks a PATRON when LIBRARIAN role is required', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Role.LIBRARIAN]);
    expect(guard.canActivate(createMockContext(Role.PATRON))).toBe(false);
  });
});