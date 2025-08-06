"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 px-4">
      <div className="bg-white/90 backdrop-blur-md border border-purple-200 rounded-3xl shadow-lg max-w-md p-8 text-center">
        <h2 className="text-3xl font-extrabold text-purple-700 mb-4">
          Oops! Something went wrong.
        </h2>
        <p className="text-purple-600 mb-6">
          {error?.message || "An unexpected error occurred. Please try again."}
        </p>
        <button
          onClick={reset}
          className="px-6 py-2 bg-pink-400 hover:bg-pink-500 text-white font-semibold rounded-xl transition focus:outline-none focus:ring-4 focus:ring-pink-300"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
