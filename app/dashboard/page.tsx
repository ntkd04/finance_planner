export default function DashboardPage() {
  const totalIncome = 10000000;  
  const totalExpense = 4500000; 
  const balance = totalIncome - totalExpense; 

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard tài chính</h1>
      <p>Tổng thu: {totalIncome.toLocaleString('vi-VN')} ₫</p>
      <p>Tổng chi: {totalExpense.toLocaleString('vi-VN')} ₫</p>
      <p className="font-semibold mt-2">Số dư hiện tại: {balance.toLocaleString('vi-VN')} ₫</p>
    </main>
  );
}
