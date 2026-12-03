"use client";

import { useActionState, useEffect } from "react";
import { updateTransaction } from "./actions";
import { FormState } from "@/lib/validation";
import { Categories, TransactionTypes } from "@/lib/constants";
import { toast } from "sonner";

type Props = {
  transaction: {
    id: string;
    type: string;
    amount: number | string;
    description: string;
    category: string;
    date: string;
  };
  onSuccess?: () => void;
};

export function TransactionEditForm({ transaction, onSuccess }: Props) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(updateTransaction, {});

  const v = state.values || {};
  const err = state.errors || {};

  useEffect(() => {
    if (state.ok && state.message) {
      toast.success(state.message);
      if (onSuccess) onSuccess();
    }
  }, [state.ok, state.message, onSuccess]);

  return (
    <form action={formAction} className="grid gap-3">
      <input type="hidden" name="id" value={transaction.id} />

      <label>
        Loại
        <select
          name="type"
          defaultValue={v.type ?? transaction.type}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
          aria-invalid={!!err.type}
        >
          {TransactionTypes.map((t) => (
            <option key={t} value={t}>
              {t === "INCOME" ? "Thu nhập" : "Chi tiêu"}
            </option>
          ))}
        </select>
        {err.type && <p className="text-red-600 text-sm mt-1">{err.type[0]}</p>}
      </label>

      <label>
        Số tiền (VND)
        <input
          type="number"
          name="amount"
          min={1}
          placeholder="Nhập số tiền"
          defaultValue={v.amount ?? transaction.amount}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
          aria-invalid={!!err.amount}
        />
        {err.amount && <p className="text-red-600 text-sm mt-1">{err.amount[0]}</p>}
      </label>

      <label>
        Mô tả
        <input
          type="text"
          name="description"
          maxLength={120}
          placeholder="Mô tả giao dịch"
          defaultValue={v.description ?? transaction.description}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
          aria-invalid={!!err.description}
        />
        {err.description && <p className="text-red-600 text-sm mt-1">{err.description[0]}</p>}
      </label>

      <label>
        Danh mục
        <select
          name="category"
          defaultValue={v.category ?? transaction.category}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
          aria-invalid={!!err.category}
        >
          {Categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {err.category && <p className="text-red-600 text-sm mt-1">{err.category[0]}</p>}
      </label>

      <label>
        Ngày
        <input
          type="date"
          name="date"
          defaultValue={v.date ?? transaction.date}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
          aria-invalid={!!err.date}
        />
        {err.date && <p className="text-red-600 text-sm mt-1">{err.date[0]}</p>}
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-4 px-4 py-2 bg-pink-500 text-white rounded disabled:opacity-50 w-full font-semibold"
      >
        {pending ? "Đang cập nhật..." : "Lưu thay đổi"}
      </button>
    </form>
  );
}