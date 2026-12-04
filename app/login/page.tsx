
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Menggunakan API Laravel yang sudah online
      const API_URL =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://laraweb.tik-pnl.my.id/api";

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      // Membaca respons API
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Email atau password salah."
        );
      }

      // Mengambil JWT Token
      const token = data.token || data.access_token;

      if (!token) {
        throw new Error(
          "Token tidak ditemukan dalam respons API."
        );
      }

      // Menyimpan token dan data pengguna
      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // Mengarahkan pengguna ke dashboard
      router.push("/login/dashboard");

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Tidak dapat terhubung ke server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Login Sistem
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5 text-center">
            {error}
          </div>
        )}

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >
          <div>
            <label className="block text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              required
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-3 rounded-lg transition"
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

      </div>
    </main>
  );
}
