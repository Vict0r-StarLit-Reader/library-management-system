export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay = 1.5,
): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  const diffMs = returnDate.getTime() - dueDate.getTime();

  if (diffMs <= 0) {
    return 0;
  }

  const overdueDays = Math.ceil(diffMs / msPerDay);
  return Number((overdueDays * ratePerDay).toFixed(2));
}