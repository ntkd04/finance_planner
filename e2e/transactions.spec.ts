import { test, expect } from "@playwright/test";

test.describe("Luồng giao dịch", () => {
  test("Chuyển hướng đến trang thêm mới", async ({ page }) => {
    await page.goto("/transactions");
    await page.getByRole("link", { name: /thêm mới/i }).click();
    await expect(page).toHaveURL(/.*\/transactions\/new/);
    await expect(page.getByPlaceholder(/nhập số tiền/i)).toBeVisible();
  });
});