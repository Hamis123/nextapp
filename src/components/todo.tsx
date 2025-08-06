"use client";
import { useState } from "react";
import { TodoType } from "@/types/todoType";

export default function Todo({
  todo,
  changeTodoText,
  toggleIsTodoDone,
  deleteTodoItem
}: {
  todo: TodoType;
  changeTodoText: (id: number, text: string) => Promise<void>;
  toggleIsTodoDone: (id: number) => Promise<void>;
  deleteTodoItem: (id: number) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleSave = () => {
    changeTodoText(todo.id, text);
    setEditing(false);
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-white/90 backdrop-blur-md border border-purple-200 rounded-3xl shadow-md">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => toggleIsTodoDone(todo.id)}
        className="h-5 w-5 rounded border-purple-300 text-pink-400 focus:ring-pink-300"
      />

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        readOnly={!editing}
        className={`flex-1 px-4 py-2 rounded-xl bg-purple-50 text-gray-800 placeholder-purple-400 transition focus:outline-none ${
          todo.done ? "line-through text-gray-400" : "text-gray-800"
        } ${editing ? "border-2 border-pink-400 focus:ring-2 focus:ring-pink-300" : "border-transparent"}`}
      />

      <div className="flex gap-3">
        {editing ? (
          <button
            onClick={handleSave}
            className="px-4 py-1 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-green-300"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="px-4 py-1 border border-purple-300 rounded-xl hover:bg-purple-100 text-purple-700 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => deleteTodoItem(todo.id)}
          className="px-4 py-1 border border-pink-300 text-pink-500 rounded-xl hover:bg-pink-100 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-pink-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
