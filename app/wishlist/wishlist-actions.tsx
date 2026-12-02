"use client";

import { useState } from "react";
import { deleteWishlistItem, updateWishlistItem } from "./actions";
import { WishlistEditForm } from "./wishlist-edit-form";

type ItemProps = {
  id: string;
  name: string;
  cost: number | string;
  priority: "LOW" | "MEDIUM" | "HIGH";
};

export function WishlistActions({ item }: { item: ItemProps }) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <>
      <div className="flex gap-4">
        <button
          className="text-blue-600 hover:underline"
          onClick={() => setIsEditing(true)}
        >
          Sửa
        </button>

        <form
          action={deleteWishlistItem}
          onSubmit={(e) => {
            if (!confirm("Bạn có chắc muốn xóa món này?")) {
              e.preventDefault();
            }
          }}
        >
          <input type="hidden" name="id" value={item.id} />
          <button type="submit" className="text-red-600 hover:underline">
            Xóa
          </button>
        </form>
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded shadow max-w-md w-full">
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
              updateAction={updateWishlistItem}
              onSuccess={() => setIsEditing(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}