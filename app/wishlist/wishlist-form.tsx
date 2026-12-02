"use client";

import { useActionState } from "react";
import React from "react";

const priorities = ["LOW", "MEDIUM", "HIGH"] as const;

type WishlistFormProps = {
  createAction: (formData: FormData) => Promise<any>;
  onSuccess?: () => void;
};

export function WishlistForm({ createAction, onSuccess }: WishlistFormProps) {
  const [state, formAction, pending] = useActionState(createAction, {});
  const { values: v = {}, errors: err = {} } = state;

  React.useEffect(() => {
    if (state.ok && onSuccess) onSuccess();
  }, [state.ok, onSuccess]);

  return (
    <form action={formAction} className="grid gap-2 max-w-sm p-4 border rounded">
      <label>
        Tên món
        <input name="name" placeholder="Tên món muốn mua" defaultValue={v.name ?? ""} required />
        {err.name && <ErrorMessage msg={err.name} />}
      </label>

      <label>
        Giá (VND)
        <input type="number" name="cost" min={1} placeholder="Giá món hàng" defaultValue={v.cost ?? ""} required />
        {err.cost && <ErrorMessage msg={err.cost} />}
      </label>

      <label>
        Mức ưu tiên
        <select name="priority" defaultValue={v.priority ?? "MEDIUM"}>
          {priorities.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {err.priority && <ErrorMessage msg={err.priority} />}
      </label>

      <button type="submit" disabled={pending} className="mt-4 px-4 py-2 bg-green-600 rounded text-white disabled:opacity-50">
        {pending ? "Đang thêm..." : "Thêm món"}
      </button>

      {state.ok && state.message && <output className="text-green-700 font-semibold mt-2">{state.message}</output>}
    </form>
  );
}

function ErrorMessage({ msg }: { msg?: string[] }) {
  if (!msg) return null;
  return <p role="alert" className="text-red-600 text-sm mt-1">{msg[0]}</p>;
}


