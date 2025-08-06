"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signupUser } from "@/actions/signup";

export default function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    pwd: '',
    confirmPwd: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.pwd !== formData.confirmPwd) {
      setError("Passwords don't match");
      return;
    }

    if (formData.pwd.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setIsLoading(true);

    try {
      const result = await signupUser({
        username: formData.username,
        email: formData.email,
        pwd: formData.pwd
      });

      if (!result.success) {
        setError(result.error || "Signup failed");
        return;
      }

      router.push("/login");
    } catch (err) {
      setError("An unexpected error occurred");
      console.error("Signup error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* Left zone */}
      <div className="md:w-1/2 flex items-center justify-center bg-white/60 backdrop-blur-md border-r border-pink-200">
        <div className="p-8 text-center">
          <h2 className="text-4xl font-bold text-purple-700 mb-4">Join Us 🌸</h2>
          <p className="text-purple-600 text-lg">
            Create your account <br /> and start your productive journey.
          </p>
        </div>
      </div>

      {/* Right zone - form */}
      <div className="md:w-1/2 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white/90 backdrop-blur-md border border-purple-200 shadow-xl rounded-3xl p-8 sm:p-10">
          <h1 className="text-3xl font-extrabold text-center text-purple-700 mb-6">
            Sign up ✨
          </h1>

          {error && (
            <div className="mb-4 text-sm text-red-700 bg-red-100 border border-red-300 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block mb-2 text-sm font-medium text-purple-700">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-purple-200 rounded-xl bg-purple-50 text-gray-800 placeholder-purple-400 focus:ring-2 focus:ring-purple-300 focus:outline-none transition"
                placeholder="Your username"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-purple-700">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-purple-200 rounded-xl bg-purple-50 text-gray-800 placeholder-purple-400 focus:ring-2 focus:ring-purple-300 focus:outline-none transition"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label htmlFor="pwd" className="block mb-2 text-sm font-medium text-purple-700">
                Password
              </label>
              <input
                type="password"
                id="pwd"
                name="pwd"
                value={formData.pwd}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-purple-200 rounded-xl bg-purple-50 text-gray-800 placeholder-purple-400 focus:ring-2 focus:ring-purple-300 focus:outline-none transition"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label htmlFor="confirmPwd" className="block mb-2 text-sm font-medium text-purple-700">
                Confirm password
              </label>
              <input
                type="password"
                id="confirmPwd"
                name="confirmPwd"
                value={formData.confirmPwd}
                onChange={handleChange}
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
              {isLoading ? "Creating account..." : "Create account"}
            </button>

            <p className="text-sm text-center text-purple-700">
              Already have an account?{" "}
              <Link href="/login" className="text-pink-500 hover:underline">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
