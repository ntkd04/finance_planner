import { test, expect } from "@playwright/test";

test("Người dùng có thể thêm & xóa giao dịch", async ({ page }) => {
  await page.goto("http://localhost:3000/transactions");

  await expect(page.locator("h1")).toHaveText(/Danh sách giao dịch/);

  await page.locator("input[name='amount']").fill("50000");
  await page.locator("input[name='description']").fill("Ăn sáng");
  await page.locator("button[type='submit']").click();

  await expect(page.locator("output[role='status']")).toHaveText(/Đã thêm giao dịch/);

  await expect(page.locator("li").first()).toContainText("Ăn sáng");
  await page.locator("button:has-text('Xóa')").first().click();
  await page.on("dialog", (dialog) => dialog.accept());

  await expect(page.locator("li").first()).not.toContainText("Ăn sáng");
});
