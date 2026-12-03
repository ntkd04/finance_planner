export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(amount);
}

export function checkMilestone(
  balance: number,
  targetCost: number,
  notifiedMilestones: number[]
): number | null {
  if (balance <= 0 || targetCost <= 0) return null;

  const progress = (balance / targetCost) * 100;
  const milestones = [100, 75, 50];

  for (const milestone of milestones) {
    if (progress >= milestone && !notifiedMilestones.includes(milestone)) {
      return milestone;
    }
  }

  return null;
}