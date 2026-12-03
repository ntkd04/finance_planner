"use client";

import { useActionState, useEffect } from "react";
import { createTransaction } from "./actions";
import { FormState } from "@/lib/validation";
import { Categories, TransactionTypes } from "@/lib/constants";
import { toast } from "sonner";

export function TransactionForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(createTransaction, {});
  const v = state.values || {};
  const err = state.errors || {};

  useEffect(() => {
    if (state.ok && state.message) {
      toast.success(state.message);
    }
  }, [state.ok, state.message]);

  return (
    <form action={formAction} className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] grid gap-5">
      <label className="block">
        <span className="text-sm font-bold text-slate-700 mb-1 block">Loại giao dịch</span>
        <select
          name="type"
          defaultValue={v.type ?? "EXPENSE"}
          className="border border-pink-100 bg-white/50 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium"
        >
          {TransactionTypes.map((t) => (
            <option key={t} value={t}>{t === "INCOME" ? "Thu nhập" : "Chi tiêu"}</option>
          ))}
        </select>
        {err.type && <p className="text-rose-500 text-sm mt-1">{err.type[0]}</p>}
      </label>

      <label className="block">
        <span className="text-sm font-bold text-slate-700 mb-1 block">Số tiền (VND)</span>
        <input
          type="number"
          name="amount"
          min={1}
          placeholder="Nhập số tiền"
          defaultValue={v.amount}
          className="border border-pink-100 bg-white/50 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium"
        />
        {err.amount && <p className="text-rose-500 text-sm mt-1">{err.amount[0]}</p>}
      </label>

      <label className="block">
        <span className="text-sm font-bold text-slate-700 mb-1 block">Mô tả</span>
        <input
          type="text"
          name="description"
          maxLength={120}
          placeholder="Mô tả giao dịch"
          defaultValue={v.description}
          className="border border-pink-100 bg-white/50 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium"
        />
        {err.description && <p className="text-rose-500 text-sm mt-1">{err.description[0]}</p>}
      </label>

      <label className="block">
        <span className="text-sm font-bold text-slate-700 mb-1 block">Danh mục</span>
        <select
          name="category"
          defaultValue={v.category ?? "FOOD"}
          className="border border-pink-100 bg-white/50 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium"
        >
          {Categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {err.category && <p className="text-rose-500 text-sm mt-1">{err.category[0]}</p>}
      </label>

      <label className="block">
        <span className="text-sm font-bold text-slate-700 mb-1 block">Ngày giao dịch</span>
        <input
          type="date"
          name="date"
          defaultValue={v.date}
          className="border border-pink-100 bg-white/50 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium"
        />
        {err.date && <p className="text-rose-500 text-sm mt-1">{err.date[0]}</p>}
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-4 px-4 py-3.5 bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-xl hover:from-pink-600 hover:to-rose-500 disabled:opacity-50 w-full font-bold shadow-md shadow-pink-200 hover:shadow-lg transition-all text-lg"
      >
        {pending ? "Đang xử lý..." : "Lưu Giao Dịch"}
      </button>
    </form>
  );
}

