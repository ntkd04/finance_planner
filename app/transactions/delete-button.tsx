"use client";

import { deleteTransaction } from "./actions";
import { toast } from "sonner";

export function DeleteButton({ transactionId }: { transactionId: string }) {
  return (
    <form
      action={deleteTransaction}
      onSubmit={(e) => {
        if (!confirm("Bạn có chắc muốn xóa giao dịch này?")) {
          e.preventDefault();
        } else {
          toast.loading("Đang xóa...", { id: "delete-toast" });
        }
      }}
    >
      <input type="hidden" name="id" value={transactionId} />
      <button
        type="submit"
        className="text-red-600 hover:underline text-sm font-semibold"
      >
        Xóa
      </button>
    </form>
  );
}