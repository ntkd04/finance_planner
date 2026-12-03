"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/login") return null;

  const links = [
    { name: "Tổng quan", href: "/dashboard" },
    { name: "Giao dịch", href: "/transactions" },
    { name: "Wishlist", href: "/wishlist" },
  ];

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <div className="sticky top-4 z-50 max-w-5xl mx-auto px-4 mb-6">
      <nav className="bg-white/70 backdrop-blur-lg border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl flex justify-between items-center p-3 px-6">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="font-bold text-xl text-pink-600 tracking-tight">
            Finance<span className="text-slate-800">Planner</span>
          </Link>
          
          <div className="hidden md:flex gap-1">
            {links.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isActive 
                      ? "bg-pink-100 text-pink-700 shadow-sm" 
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="text-sm font-semibold text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition-colors"
        >
          Đăng xuất
        </button>
      </nav>
    </div>
  );
}