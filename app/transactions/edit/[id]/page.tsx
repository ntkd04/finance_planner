import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/dal";
import { formatVND } from "@/lib/finance";
import { TransactionFilters } from "../../transaction-filters";
import { DeleteButton } from "../../delete-button";
import { TransactionType, Category } from "@/generated/prisma/client";

export const dynamic = "force-dynamic";

function getDateRange(range: string) {
  const now = new Date();
  if (range === "last-month") {
    return { gte: new Date(now.getFullYear(), now.getMonth() - 1, 1), lt: new Date(now.getFullYear(), now.getMonth(), 1) };
  }
  if (range === "this-month") {
    return { gte: new Date(now.getFullYear(), now.getMonth(), 1), lt: new Date(now.getFullYear(), now.getMonth() + 1, 1) };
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
    <main className="p-6 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Lịch sử giao dịch</h1>
        
        <div className="flex gap-3 w-full sm:w-auto">
          <a 
            href="/api/transactions/export" 
            className="bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 font-semibold transition-all flex-1 sm:flex-none text-center text-sm shadow-sm"
          >
            Xuất CSV
          </a>
          <Link 
            href="/transactions/new" 
            className="bg-gradient-to-r from-pink-500 to-rose-400 text-white px-5 py-2 rounded-xl hover:from-pink-600 hover:to-rose-500 shadow-md shadow-pink-200 hover:shadow-lg transition-all text-sm font-bold flex-1 sm:flex-none text-center"
          >
            + Thêm mới
          </Link>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-sm mb-6">
        <TransactionFilters range={range} type={typeStr} category={categoryStr} />
      </div>

      {transactions.length === 0 ? (
        <div className="bg-white/50 backdrop-blur-sm text-center py-16 rounded-2xl border border-dashed border-pink-200">
          <p className="text-slate-500 font-medium text-lg">Chưa có giao dịch nào.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {transactions.map((t) => (
            <li
              key={t.id}
              className="bg-white/80 backdrop-blur-sm p-5 rounded-2xl border border-white/60 flex justify-between items-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <p className="font-bold text-lg text-slate-800">{t.description}</p>
                <p className={`text-sm font-semibold mt-1 ${t.type === "INCOME" ? "text-emerald-500" : "text-rose-500"}`}>
                  {t.type === "INCOME" ? "+" : "-"}{formatVND(t.amount)} <span className="text-slate-400 font-normal">|</span> {t.category}
                </p>
                <p className="text-xs text-slate-400 mt-2 font-medium">{new Date(t.date).toLocaleDateString("vi-VN")}</p>
              </div>
              <div className="flex gap-4 items-center">
                <Link
                  href={`/transactions/edit/${t.id}`}
                  className="text-slate-500 hover:text-pink-600 text-sm font-bold transition-colors"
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