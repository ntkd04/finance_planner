"use client";

import { useActionState, useEffect } from "react";
import { updateWishlistItem } from "./actions";
import { FormState } from "@/lib/validation";
import { toast } from "sonner";

type Props = {
  id: string;
  defaultValues: {
    name: string;
    cost: number | string;
    priority: string;
  };
  onSuccess: () => void;
};

export function WishlistEditForm({ id, defaultValues, onSuccess }: Props) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(updateWishlistItem, {});
  const v = state.values || {};
  const err = state.errors || {};

  useEffect(() => {
    if (state.ok && state.message) {
      toast.success(state.message);
      onSuccess();
    }
  }, [state, onSuccess]);

  return (
    <form action={formAction} className="grid gap-3">
      <input type="hidden" name="id" value={id} />

      <label>
        Tên món
        <input
          type="text"
          name="name"
          defaultValue={v.name ?? defaultValues.name}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
        />
        {err.name && <p className="text-red-600 text-sm mt-1">{err.name[0]}</p>}
      </label>

      <label>
        Giá (VND)
        <input
          type="number"
          name="cost"
          min={1}
          defaultValue={v.cost ?? defaultValues.cost}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
        />
        {err.cost && <p className="text-red-600 text-sm mt-1">{err.cost[0]}</p>}
      </label>

      <label>
        Mức ưu tiên
        <select
          name="priority"
          defaultValue={v.priority ?? defaultValues.priority}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
        >
          <option value="LOW">Thấp</option>
          <option value="MEDIUM">Trung bình</option>
          <option value="HIGH">Cao</option>
        </select>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 bg-pink-500 text-white p-2 rounded disabled:opacity-50 font-semibold"
      >
        {pending ? "Đang lưu..." : "Lưu thay đổi"}
      </button>
      {err.general && <p className="text-red-600 text-sm mt-1">{err.general[0]}</p>}
    </form>
  );
}
