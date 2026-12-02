"use client";

import { useRouter } from "next/navigation";
import { TransactionEditForm } from "../../transaction-edit-form";

type Props = {
  transaction: {
    id: string;
    type: string;
    amount: number | string;
    description: string;
    category: string;
    date: string;
  };
};

export function EditTransactionClient({ transaction }: Props) {
  const router = useRouter();

  return (
    <TransactionEditForm
      transaction={transaction}
      onSuccess={() => {
        alert("Đã cập nhật giao dịch thành công!");
        router.push("/transactions");
        router.refresh();
      }}
    />
  );
}