import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/dal";
import { formatVND } from "@/lib/finance";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser();

  const [incomeData, expenseData] = await Promise.all([
    prisma.transaction.aggregate({
      _sum: { amount: true },
      where: { 
        userId: user.id,
        type: "INCOME" 
      },
    }),
    prisma.transaction.aggregate({
      _sum: { amount: true },
      where: { 
        userId: user.id,
        type: "EXPENSE" 
      },
    }),
  ]);

  const totalIncome = incomeData._sum.amount ?? 0;
  const totalExpense = expenseData._sum.amount ?? 0;
  const balance = totalIncome - totalExpense;

  return (
    <main className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Dashboard tài chính</h1>
      <p>Tổng thu: {formatVND(totalIncome)}</p>
      <p>Tổng chi: {formatVND(totalExpense)}</p>
      <p className="font-semibold mt-2">Số dư hiện tại: {formatVND(balance)}</p>
    </main>
  );
}

