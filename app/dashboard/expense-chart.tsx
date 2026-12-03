"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { formatVND } from "@/lib/finance";

const COLORS = ["#f43f5e", "#fb923c", "#fbbf24", "#f472b6", "#ec4899", "#fcd34d", "#e879f9", "#fda4af"];

type ChartData = {
  name: string;
  value: number;
};

export function ExpenseChart({ data }: { data: ChartData[] }) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center bg-slate-50/50 rounded-2xl border border-dashed border-pink-200">
        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4 text-pink-500">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-700 mb-1">Chưa có dữ liệu chi tiêu</h3>
        <p className="text-slate-500 text-sm mb-4">Thêm giao dịch đầu tiên để xem biểu đồ nhé.</p>
      </div>
    );
  }

  const totalExpense = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full mt-4">
      <div className="relative w-full md:w-1/2 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: any) => formatVND(Number(value) || 0)}
              contentStyle={{ borderRadius: '8px', border: '1px solid #fbcfe8', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-sm text-slate-500 font-medium">Tổng chi</span>
          <span className="text-lg font-bold text-slate-800">{formatVND(totalExpense)}</span>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <ul className="space-y-3">
          {data.map((item, index) => {
            const percent = ((item.value / totalExpense) * 100).toFixed(1);
            return (
              <li key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-slate-700 font-medium">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-800 font-semibold">{formatVND(item.value)}</span>
                  <span className="text-slate-500 ml-2 text-xs">({percent}%)</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}