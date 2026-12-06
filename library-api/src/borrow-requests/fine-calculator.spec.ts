import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('returns 0 when returned on or before the due date', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const onTimeDate = new Date('2026-12-10T00:00:00Z');
    const earlyDate = new Date('2026-12-08T00:00:00Z');

    expect(calculateFine(dueDate, onTimeDate, 2)).toBe(0);
    expect(calculateFine(dueDate, earlyDate, 2)).toBe(0);
  });

  it('computes the correct fine when returned late', () => {
    const dueDate = new Date('2026-12-10T00:00:00Z');
    const lateDate = new Date('2026-12-13T00:00:00Z'); // 3 days late

    expect(calculateFine(dueDate, lateDate, 2)).toBe(6);
  });
});