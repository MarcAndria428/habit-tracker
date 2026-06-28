import TodoList from "@/components/todos/TodoList";
import React from "react";

const Todos = () => {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center px-4 py-16">
      <div className="w-full max-w-lg">
        <div className="mb-10">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Todos
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            Gérez vos tâches du quotidien
          </p>
        </div>
        <TodoList />
      </div>
    </main>
  );
};

export default Todos;
