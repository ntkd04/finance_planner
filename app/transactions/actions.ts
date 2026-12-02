"use server";

import * as z from "zod";
import { prisma } from "@/lib/prisma";
import { transactionSchema, FormState, readValues } from "@/lib/validation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/dal";

export async function updateTransaction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser();

  const id = formData.get("id");
  if (typeof id !== "string") {
    return { errors: { id: ["ID không hợp lệ"] } };
  }

  const values = readValues(formData);
  const parsed = transactionSchema.safeParse(values);

  if (!parsed.success) {
    const flat = z.flattenError(parsed.error);
    return { errors: flat.fieldErrors, values };
  }

  const result = await prisma.transaction.updateMany({
    where: { id, userId: user.id },
    data: {
      ...parsed.data,
      date: new Date(parsed.data.date),
    },
  });

  if (result.count === 0) {
    return { errors: { id: ["Giao dịch không tồn tại hoặc không có quyền"] } };
  }

  revalidatePath("/transactions");
  return { ok: true, message: "Đã cập nhật giao dịch" };
}

export async function createTransaction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser();

  const values = readValues(formData);
  const parsed = transactionSchema.safeParse(values);

  if (!parsed.success) {
    const flat = z.flattenError(parsed.error);
    return { errors: flat.fieldErrors, values };
  }

  await prisma.transaction.create({
    data: {
      ...parsed.data,
      userId: user.id,
      date: new Date(parsed.data.date),
    },
  });

  revalidatePath("/transactions");
  return { ok: true, message: "Đã thêm giao dịch mới" };
}

export async function deleteTransaction(formData: FormData) {
  const user = await requireUser();

  const id = formData.get("id");
  if (typeof id !== "string") throw new Error("ID không hợp lệ");

  await prisma.transaction.deleteMany({
    where: { id, userId: user.id },
  });

  revalidatePath("/transactions");
}



