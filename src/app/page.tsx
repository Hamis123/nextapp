import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getTodos } from "@/actions/todoAction";
import Todos from "@/components/todos";

export default async function HomePage() {
  const cookieStore = await cookies();
  const userCookie = cookieStore.get('currentUser')?.value;

  if (!userCookie) {
    redirect("/login");
  }

  let todos = [];
  let username = "User";
  
  try {
    const userData = JSON.parse(decodeURIComponent(userCookie));
    username = userData.username || "User";
    todos = await getTodos();
  } catch (error) {
    console.error("Error:", error);
    const cooki = await cookies();
    cooki.delete('currentUser');
    redirect("/login");
  }

 return (
  <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex flex-col">
    <header className="w-full max-w-4xl mx-auto flex justify-end items-start px-2 py-4 mt-4">
      <a
        href="/logout"
        className="px-5 py-2 bg-pink-400 text-white font-semibold rounded-xl shadow hover:bg-pink-500 focus:outline-none focus:ring-4 focus:ring-pink-300 transition"
      >
        Logout
      </a>
    </header>

    <main className="flex-grow max-w-4xl mx-auto p-8 bg-white/90 backdrop-blur-md border border-purple-200 rounded-3xl shadow-xl mt-6 text-center">
      <h1 className="text-3xl font-extrabold text-purple-700 mb-2">
        Welcome to {username}&apos;s Todo List
      </h1>
      <p className="text-purple-600 mb-6 text-lg">
        Organize all your tasks efficiently here.
      </p>

      <Todos initialTodos={todos} />
    </main>
  </div>
);

}