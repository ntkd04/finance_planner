import { render, screen, fireEvent } from "@testing-library/react";
import { TransactionForm } from "@/app/transactions/transaction-form";
import { vi, describe, test, expect } from "vitest";

vi.mock("@/app/transactions/actions", () => ({
  createTransaction: vi.fn(),
}));

describe("TransactionForm", () => {
  test("Hiển thị form và nhập dữ liệu", () => {
    render(<TransactionForm />);

    const amountInput = screen.getByPlaceholderText(/nhập số tiền/i);
    const descInput = screen.getByPlaceholderText(/mô tả giao dịch/i);

    expect(amountInput).toBeInTheDocument();
    expect(descInput).toBeInTheDocument();

    fireEvent.change(amountInput, {
      target: { value: "100000" },
    });

    fireEvent.change(descInput, {
      target: { value: "Mua đồ ăn" },
    });

    expect(screen.getByDisplayValue("100000")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Mua đồ ăn")).toBeInTheDocument();
  });

  test("Nút submit hiển thị đúng trạng thái ban đầu", () => {
    render(<TransactionForm />);

    const button = screen.getByRole("button", { name: /thêm giao dịch/i });
    expect(button).not.toBeDisabled();
  });
});
