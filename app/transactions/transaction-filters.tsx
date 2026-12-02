"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Categories, TransactionTypes } from "@/lib/constants";

export function TransactionFilters({
  range,
  type,
  category,
}: {
  range: string;
  type?: string;
  category?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "ALL" || value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex gap-2 mb-4 flex-wrap">
      <select
        value={range}
        onChange={(e) => handleFilterChange("range", e.target.value)}
        className="border p-2 rounded"
      >
        <option value="this-month">Tháng này</option>
        <option value="last-month">Tháng trước</option>
        <option value="ALL">Tất cả thời gian</option>
      </select>

      <select
        value={type || "ALL"}
        onChange={(e) => handleFilterChange("type", e.target.value)}
        className="border p-2 rounded"
      >
        <option value="ALL">Thu và Chi</option>
        {TransactionTypes.map((t) => (
          <option key={t} value={t}>{t === "INCOME" ? "Thu" : "Chi"}</option>
        ))}
      </select>

      <select
        value={category || "ALL"}
        onChange={(e) => handleFilterChange("category", e.target.value)}
        className="border p-2 rounded"
      >
        <option value="ALL">Tất cả danh mục</option>
        {Categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
