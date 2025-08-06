"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginUser } from "@/actions/login";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await loginUser(email, password);
      if (!result.success) {
        setError(result.error);
        return;
      }

      const cookieValue = encodeURIComponent(JSON.stringify(result.user));
      document.cookie = `currentUser=${cookieValue}; path=/; max-age=${60 * 60 * 24 * 7}`;
      window.location.href = "/";
    } catch (err) {
      setError("Login failed");
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* Left zone */}
      <div className="md:w-1/2 flex items-center justify-center bg-white/60 backdrop-blur-md border-r border-pink-200">
        <div className="p-8 text-center">
          <h2 className="text-4xl font-bold text-purple-700 mb-4">Welcome Back 🌸</h2>
          <p className="text-purple-600 text-lg">
            Sign in to continue your journey <br /> Your productivity, beautifully organized.
          </p>
          
        </div>
      </div>

      {/* Right zone - form */}
      <div className="md:w-1/2 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white/90 backdrop-blur-md border border-purple-200 shadow-xl rounded-3xl p-8 sm:p-10">
          <h1 className="text-3xl font-extrabold text-center text-purple-700 mb-6">
            Sign in ✨
          </h1>

          {error && (
            <div className="mb-4 text-sm text-red-700 bg-red-100 border border-red-300 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-purple-700">
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 border border-purple-200 rounded-xl bg-purple-50 text-gray-800 placeholder-purple-400 focus:ring-2 focus:ring-purple-300 focus:outline-none transition"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-medium text-purple-700">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border border-purple-200 rounded-xl bg-purple-50 text-gray-800 placeholder-purple-400 focus:ring-2 focus:ring-purple-300 focus:outline-none transition"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-pink-400 hover:bg-pink-500 text-white font-semibold py-2.5 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>

            <p className="text-sm text-center text-purple-700">
              Don't have an account?{" "}
              <Link href="/signup" className="text-pink-500 hover:underline">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
