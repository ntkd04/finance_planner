import Link from "next/link";
import { TransactionForm } from "../transaction-form";

export default function NewTransactionPage() {
  return (
    <main className="p-6 max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Thêm giao dịch mới</h1>
        <Link href="/transactions" className="text-pink-600 hover:text-pink-700 hover:underline">
          Quay lại
        </Link>
      </div>
      <TransactionForm />
    </main>
  );
}