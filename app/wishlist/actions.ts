"use server";

import * as z from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/dal";
import { revalidatePath } from "next/cache";
import { FormState } from "@/lib/validation";

const wishlistSchema = z.object({
  name: z.string().min(1, "Tên món không được bỏ trống").max(120, "Tối đa 120 ký tự"),
  cost: z.coerce.number().int().positive("Giá phải là số nguyên dương"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
});

export async function createWishlistItem(prevState: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const values = Object.fromEntries(formData.entries());
  const parsed = wishlistSchema.safeParse(values);

  if (!parsed.success) {
    const flat = z.flattenError(parsed.error);
    return { errors: flat.fieldErrors, values };
  }

  await prisma.wishlistItem.create({
    data: {
      userId: user.id,
      name: parsed.data.name.trim(),
      cost: parsed.data.cost,
      priority: parsed.data.priority,
    },
  });

  revalidatePath("/wishlist");
  return { ok: true, message: "Đã thêm món đồ vào wishlist" };
}

export async function updateWishlistItem(prevState: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const id = formData.get("id");

  if (typeof id !== "string") {
    return { errors: { id: ["ID không hợp lệ"] } };
  }

  const values = Object.fromEntries(formData.entries());
  const parsed = wishlistSchema.safeParse(values);

  if (!parsed.success) {
    const flat = z.flattenError(parsed.error);
    return { errors: flat.fieldErrors, values };
  }

  const res = await prisma.wishlistItem.updateMany({
    where: { id, userId: user.id },
    data: {
      name: parsed.data.name.trim(),
      cost: parsed.data.cost,
      priority: parsed.data.priority,
    },
  });

  if (res.count === 0) {
    return { errors: { general: ["Không có quyền hoặc món đồ không tồn tại"] }, values };
  }

  revalidatePath("/wishlist");
  return { ok: true, message: "Đã cập nhật món đồ thành công" };
}

export async function deleteWishlistItem(formData: FormData) {
  const user = await requireUser();
  const id = formData.get("id");

  if (typeof id !== "string") throw new Error("ID không hợp lệ");

  await prisma.wishlistItem.deleteMany({
    where: { id, userId: user.id },
  });

  revalidatePath("/wishlist");
}



