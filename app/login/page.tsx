"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = new FormData(e.currentTarget);
    const input = {
      email: String(data.get("email")),
      password: String(data.get("password")),
      name: String(data.get("name") ?? ""),
    };
    const { error } = isSignUp
      ? await authClient.signUp.email(input)
      : await authClient.signIn.email(input);
    if (error) return setError(error.message ?? "Lỗi không xác định");
    router.push("/transactions");
  }

  return (
    <main className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">{isSignUp ? "Đăng ký" : "Đăng nhập"}</h1>

      <form onSubmit={handleSubmit} className="grid gap-4">
        {isSignUp && (
          <input
            name="name"
            placeholder="Tên"
            className="border p-2 rounded"
            required
          />
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu (≥ 8 ký tự)"
          className="border p-2 rounded"
          required
          minLength={8}
        />

        {error && <p className="text-red-600">{error}</p>}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {isSignUp ? "Đăng ký" : "Đăng nhập"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => setIsSignUp(!isSignUp)}
        className="mt-4 text-blue-600 underline"
      >
        {isSignUp ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Tạo mới"}
      </button>

      <hr className="my-6" />

      <button
        type="button"
        className="bg-gray-800 text-white px-4 py-2 rounded w-full"
        onClick={() =>
          authClient.signIn.social({
            provider: "github",
            callbackURL: "/transactions",
          })
        }
      >
        Đăng nhập với GitHub
      </button>
    </main>
  );
}


