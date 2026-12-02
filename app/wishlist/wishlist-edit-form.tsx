"use client";

import { useActionState, useEffect } from "react";
import { FormState } from "@/lib/validation";

type Props = {
  id: string;
  defaultValues: {
    name: string;
    cost: number | string;
    priority: string;
  };
  updateAction: (prevState: FormState, formData: FormData) => Promise<FormState>;
  onSuccess: () => void;
};

export function WishlistEditForm({ id, defaultValues, updateAction, onSuccess }: Props) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(updateAction, {});
  
  const v = state.values || {};
  const err = state.errors || {};

  useEffect(() => {
    if (state.ok && onSuccess) {
      onSuccess();
    }
  }, [state.ok, onSuccess]);

  return (
    <form action={formAction} className="grid gap-3">
      <input type="hidden" name="id" value={id} />

      <label>
        Tên món
        <input
          type="text"
          name="name"
          defaultValue={v.name ?? defaultValues.name}
          className="border p-2 w-full rounded"
          aria-invalid={!!err.name}
        />
        {err.name && <p className="text-red-600 text-sm">{err.name[0]}</p>}
      </label>

      <label>
        Giá (VND)
        <input
          type="number"
          name="cost"
          min={1}
          defaultValue={v.cost ?? defaultValues.cost}
          className="border p-2 w-full rounded"
          aria-invalid={!!err.cost}
        />
        {err.cost && <p className="text-red-600 text-sm">{err.cost[0]}</p>}
      </label>

      <label>
        Mức ưu tiên
        <select
          name="priority"
          defaultValue={v.priority ?? defaultValues.priority}
          className="border p-2 w-full rounded"
        >
          <option value="LOW">Thấp</option>
          <option value="MEDIUM">Trung bình</option>
          <option value="HIGH">Cao</option>
        </select>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 bg-blue-600 text-white p-2 rounded disabled:opacity-50"
      >
        {pending ? "Đang lưu..." : "Lưu thay đổi"}
      </button>
      
      {err.general && <p className="text-red-600 text-sm">{err.general[0]}</p>}
    </form>
  );
}
