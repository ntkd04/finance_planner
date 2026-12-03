"use client";

import { useState, useTransition } from "react";
import { deleteWishlistItem } from "./actions";
import { WishlistEditForm } from "./wishlist-edit-form";
import { toast } from "sonner";

type ItemProps = {
  id: string;
  name: string;
  cost: number | string;
  priority: "LOW" | "MEDIUM" | "HIGH";
};

export function WishlistActions({ item }: { item: ItemProps }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!confirm("Bạn có chắc muốn xóa món này?")) return;

    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await deleteWishlistItem(formData);
      toast.success("Đã xóa món đồ khỏi wishlist!");
    });
  };

  return (
    <>
      <div className="flex gap-4 items-center">
        <button
          className="text-pink-600 hover:text-pink-700 hover:underline text-sm font-semibold"
          onClick={() => setIsEditing(true)}
        >
          Sửa
        </button>

        <form onSubmit={handleDelete}>
          <input type="hidden" name="id" value={item.id} />
          <button
            type="submit"
            disabled={isPending}
            className="text-red-600 hover:underline text-sm font-semibold disabled:opacity-50"
          >
            {isPending ? "Đang xóa..." : "Xóa"}
          </button>
        </form>
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white/80 backdrop-blur-md border-pink-100 p-6 rounded shadow max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">Sửa món đồ</h2>
              <button
                className="text-red-600 font-semibold"
                onClick={() => setIsEditing(false)}
              >
                Đóng
              </button>
            </div>
            <WishlistEditForm
              id={item.id}
              defaultValues={item}
              onSuccess={() => setIsEditing(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}