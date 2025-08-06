"use client";
import { useState } from "react";

export default function AddTodo({ createTodo }: { createTodo: (text: string) => Promise<void> }) {
  const [input, setInput] = useState("");

  const handleAdd = async () => {
    if (input.trim()) {
      await createTodo(input);
      setInput("");
    }
  };

  return (
    <section className="min-h-[150px] flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-3xl p-6 shadow-lg">
      <div className="w-full max-w-xl bg-white/90 backdrop-blur-md border border-purple-200 rounded-3xl flex gap-4 px-6 py-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Add a new todo..."
          className="flex-1 px-4 py-2 border border-purple-200 rounded-xl bg-purple-50 text-gray-800 placeholder-purple-400 focus:ring-2 focus:ring-purple-300 focus:outline-none transition"
        />
        <button
          onClick={handleAdd}
          className="px-6 py-2 bg-pink-400 hover:bg-pink-500 text-white font-semibold rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-pink-300"
          disabled={!input.trim()}
        >
          Add
        </button>
      </div>
    </section>
  );
}
