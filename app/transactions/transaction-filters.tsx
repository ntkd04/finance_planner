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
    if (value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">
      <select
        name="range"
        value={range}
        onChange={(e) => handleFilterChange("range", e.target.value)}
        className="border border-pink-100 bg-white/50 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium text-sm"
      >
        <option value="this-month">Tháng này</option>
        <option value="last-month">Tháng trước</option>
        <option value="ALL">Tất cả thời gian</option>
      </select>

      <select
        name="type"
        value={type || "ALL"}
        onChange={(e) => handleFilterChange("type", e.target.value)}
        className="border border-pink-100 bg-white/50 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium text-sm"
      >
        <option value="ALL">Thu và Chi</option>
        {TransactionTypes.map((t) => (
          <option key={t} value={t}>{t === "INCOME" ? "Thu nhập" : "Chi tiêu"}</option>
        ))}
      </select>

      <select
        name="category"
        value={category || "ALL"}
        onChange={(e) => handleFilterChange("category", e.target.value)}
        className="border border-pink-100 bg-white/50 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-slate-700 font-medium text-sm"
      >
        <option value="ALL">Tất cả danh mục</option>
        {Categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
