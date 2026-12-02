import { describe, test, expect } from "vitest";
import { transactionSchema, readValues } from "@/lib/validation";

describe("transactionSchema validation", () => {
  test("Valid data passes", () => {
    const data = {
      type: "INCOME",
      amount: "1000000",
      description: "Lương tháng",
      category: "SALARY",
      date: "2026-11-30",
    };
    const result = transactionSchema.safeParse(data);
    expect(result.success).toBe(true);
  });

  test("Invalid amount fails", () => {
    const data = {
      type: "EXPENSE",
      amount: "-10000",
      description: "Mua đồ",
      category: "FOOD",
      date: "2026-11-30",
    };
    const result = transactionSchema.safeParse(data);
    expect(result.success).toBe(false);
  });
});

describe("readValues", () => {
  test("Converts FormData to object", () => {
    const formData = new FormData();
    formData.set("type", "INCOME");
    formData.set("amount", "500000");
    const values = readValues(formData);
    expect(values.type).toBe("INCOME");
    expect(values.amount).toBe("500000");
  });
});
