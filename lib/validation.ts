import * as z from "zod";

export const transactionSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]),
  amount: z.coerce.number().min(1, "Số tiền phải lớn hơn 0"),
  description: z.string().min(1, "Mô tả không được để trống").max(120, "Mô tả quá dài"),
  category: z.enum([
    "FOOD", "TRANSPORT", "ENTERTAINMENT", "SHOPPING", 
    "BILLS", "SALARY", "INVESTMENT", "OTHER"
  ]),
  date: z.string().min(1, "Ngày không hợp lệ"),
});

export type FormState = {
  ok?: boolean;
  message?: string;
  values?: Record<string, any>;
  errors?: Record<string, string[]>;
};

export function readValues(formData: FormData): Record<string, string> {
  return {
    type: (formData.get("type") as string) || "",
    amount: (formData.get("amount") as string) || "",
    description: (formData.get("description") as string) || "",
    category: (formData.get("category") as string) || "",
    date: (formData.get("date") as string) || "",
  };
}


