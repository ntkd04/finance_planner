import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { EditTransactionClient } from "./edit-client";

export default async function EditTransactionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const transaction = await prisma.transaction.findUnique({
    where: { id },
  });

  if (!transaction) {
    notFound();
  }

  const formattedTransaction = {
    id: transaction.id,
    type: transaction.type,
    amount: transaction.amount,
    description: transaction.description,
    category: transaction.category,
    date: transaction.date.toISOString().split("T")[0],
  };

  return (
    <main className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Chỉnh sửa giao dịch</h1>
      <EditTransactionClient transaction={formattedTransaction} />
    </main>
  );
}
