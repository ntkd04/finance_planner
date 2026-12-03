"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        await authClient.signUp.email({
          email,
          password,
          name,
          fetchOptions: {
            onSuccess: () => {
              toast.success("Đăng ký thành công!");
              router.push("/dashboard");
            },
            onError: (ctx) => {
              toast.error(ctx.error.message);
            },
          },
        });
      } else {
        await authClient.signIn.email({
          email,
          password,
          fetchOptions: {
            onSuccess: () => {
              toast.success("Đăng nhập thành công!");
              router.push("/dashboard");
            },
            onError: (ctx) => {
              toast.error(ctx.error.message);
            },
          },
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGitHubLogin = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-lg border border-white/60 p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-8 text-center tracking-tight">
          {isSignUp ? "Tạo tài khoản" : "Chào mừng trở lại"}
        </h1>
        
        <form onSubmit={handleSubmit} className="grid gap-4">
          {isSignUp && (
            <input
              type="text"
              placeholder="Tên của bạn"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-pink-100 bg-white/50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-pink-100 bg-white/50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all"
            required
          />
          <input
            type="password"
            placeholder="Mật khẩu (≥ 8 ký tự)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-pink-100 bg-white/50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-pink-500 to-rose-400 text-white p-3 rounded-xl hover:from-pink-600 hover:to-rose-500 font-bold shadow-md shadow-pink-200 hover:shadow-lg transition-all disabled:opacity-50 mt-2"
          >
            {loading ? "Đang xử lý..." : isSignUp ? "Đăng ký" : "Đăng nhập"}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <hr className="flex-1 border-slate-200" />
          <span className="px-4 text-slate-400 text-sm font-medium">Hoặc</span>
          <hr className="flex-1 border-slate-200" />
        </div>

        <button
          onClick={handleGitHubLogin}
          className="w-full bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-900 font-bold shadow-md transition-all flex items-center justify-center gap-2"
        >
          Đăng nhập với GitHub
        </button>

        <p className="mt-8 text-center text-sm text-slate-600">
          {isSignUp ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-pink-600 hover:text-pink-700 hover:underline font-bold transition-all"
          >
            {isSignUp ? "Đăng nhập" : "Tạo mới"}
          </button>
        </p>
      </div>
    </div>
  );
}


