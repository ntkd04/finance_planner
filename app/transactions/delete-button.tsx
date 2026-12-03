"use client";

import { deleteTransaction } from "./actions";
import { toast } from "sonner";
import { useTransition } from "react";

export function DeleteButton({ transactionId }: { transactionId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!confirm("Bạn có chắc muốn xóa giao dịch này?")) {
      return;
    }

    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      await deleteTransaction(formData);
      toast.success("Đã xóa giao dịch thành công!");
    });
  };

  return (
    <form onSubmit={handleDelete}>
      <input type="hidden" name="id" value={transactionId} />
      <button
        type="submit"
        disabled={isPending}
        className="text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Đang xóa..." : "Xóa"}
      </button>
    </form>
  );
}