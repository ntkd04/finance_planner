import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/dal";
import { formatVND } from "@/lib/finance";
import { TransactionFilters } from "./transaction-filters";
import { DeleteButton } from "./delete-button";
import { TransactionType, Category } from "@/generated/prisma/client";

export const dynamic = "force-dynamic";

function getDateRange(range: string) {
  const now = new Date();
  if (range === "last-month") {
    return {
      gte: new Date(now.getFullYear(), now.getMonth() - 1, 1),
      lt: new Date(now.getFullYear(), now.getMonth(), 1),
    };
  }
  if (range === "this-month") {
    return {
      gte: new Date(now.getFullYear(), now.getMonth(), 1),
      lt: new Date(now.getFullYear(), now.getMonth() + 1, 1),
    };
  }
  return {};
}

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  
  const range = (params.range as string) ?? "this-month";
  const typeStr = params.type as string;
  const categoryStr = params.category as string;

  const type = (typeStr && typeStr !== "ALL") ? (typeStr as TransactionType) : undefined;
  const category = (categoryStr && categoryStr !== "ALL") ? (categoryStr as Category) : undefined;

  const dateRange = getDateRange(range);
  
  const where: any = {
    userId: user.id,
    ...(dateRange.gte && { date: { gte: dateRange.gte, lt: dateRange.lt } }),
  };
  
  if (type) where.type = type;
  if (category) where.category = category;

  const transactions = await prisma.transaction.findMany({
    where,
    orderBy: { date: "desc" },
  });

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Danh sách giao dịch</h1>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <a 
            href="/api/transactions/export" 
            className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm font-semibold flex-1 sm:flex-none text-center"
          >
            Xuất CSV
          </a>
          <Link 
            href="/transactions/new" 
            className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 text-sm font-semibold flex-1 sm:flex-none text-center"
          >
            + Thêm mới
          </Link>
        </div>
      </div>

      <TransactionFilters range={range} type={typeStr} category={categoryStr} />

      {transactions.length === 0 ? (
        <p className="text-gray-500 text-center py-10 border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 rounded">Chưa có giao dịch nào.</p>
      ) : (
        <ul className="space-y-4">
          {transactions.map((t) => (
            <li
              key={t.id}
              className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-4 rounded-lg flex justify-between items-center shadow-sm bg-white/80 backdrop-blur-md border-pink-100 hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold text-lg">{t.description}</p>
                <p className={`text-sm ${t.type === "INCOME" ? "text-green-600" : "text-red-600"}`}>
                  {t.type === "INCOME" ? "+" : "-"}{formatVND(t.amount)} - {t.category}
                </p>
                <p className="text-xs text-gray-500">{new Date(t.date).toLocaleDateString("vi-VN")}</p>
              </div>
              <div className="flex gap-4 items-center">
                <Link
                  href={`/transactions/edit/${t.id}`}
                  className="text-pink-600 hover:text-pink-700 hover:underline text-sm font-semibold"
                >
                  Sửa
                </Link>
                <DeleteButton transactionId={t.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
