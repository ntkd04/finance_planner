import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <main className="min-h-[85vh] flex flex-col items-center justify-center text-center px-4">
      <div className="bg-white/60 backdrop-blur-lg border border-white/60 p-10 md:p-16 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] max-w-3xl w-full">
        <div className="w-20 h-20 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-4">
          Quản lý tài chính <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400">
            Thông minh & Dễ dàng
          </span>
        </h1>
        
        <p className="text-slate-500 text-lg mb-8 max-w-lg mx-auto">
          Theo dõi thu chi, trực quan hóa dữ liệu bằng biểu đồ và lên kế hoạch tiết kiệm cho những món đồ mơ ước của bạn.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {session ? (
            <Link 
              href="/dashboard" 
              className="bg-gradient-to-r from-pink-500 to-rose-400 text-white px-8 py-3.5 rounded-xl font-bold text-lg hover:from-pink-600 hover:to-rose-500 shadow-lg shadow-pink-200 hover:-translate-y-1 transition-all"
            >
              Vào Dashboard ngay
            </Link>
          ) : (
            <>
              <Link 
                href="/login" 
                className="bg-gradient-to-r from-pink-500 to-rose-400 text-white px-8 py-3.5 rounded-xl font-bold text-lg hover:from-pink-600 hover:to-rose-500 shadow-lg shadow-pink-200 hover:-translate-y-1 transition-all"
              >
                Bắt đầu ngay
              </Link>
              <a 
                href="https://github.com/ntkd04/finance_planner" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-slate-700 border border-slate-200 px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-sm"
              >
                Xem trên GitHub
              </a>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

