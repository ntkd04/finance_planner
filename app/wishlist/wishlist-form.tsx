"use client";

import { useActionState, useEffect } from "react";
import { createWishlistItem } from "./actions";
import { FormState } from "@/lib/validation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function WishlistForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState<FormState, FormData>(createWishlistItem, {});
  const v = state.values || {};
  const err = state.errors || {};

  useEffect(() => {
    if (state.ok && state.message) {
      toast.success(state.message);
      router.push("/wishlist");
    }
  }, [state, router]);

  return (
    <form action={formAction} className="grid gap-3">
      <label>
        Tên món đồ
        <input
          type="text"
          name="name"
          placeholder="VD: Mua tai nghe mới"
          defaultValue={v.name as string}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
        />
        {err.name && <p className="text-red-600 text-sm mt-1">{err.name[0]}</p>}
      </label>

      <label>
        Giá dự kiến (VND)
        <input
          type="number"
          name="cost"
          min={1}
          placeholder="Nhập giá tiền"
          defaultValue={v.cost as string}
          className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-2 w-full rounded mt-1"
        />
        {err.cost && <p className="text-red-600 text-sm mt-1">{err.cost[0]}</p>}
      </label>

      <label>
        Mức ưu tiên
        <select
          name="priority"
          defaultValue={(v.priority as string) || "MEDIUM"}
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
        className="mt-4 px-4 py-2 bg-pink-500 text-white rounded disabled:opacity-50 w-full font-semibold"
      >
        {pending ? "Đang thêm..." : "Thêm vào Wishlist"}
      </button>
    </form>
  );
}


