"use client";
import { useEffect, useState } from "react";
import TodoInput from "./TodoInput";
import TodoFilters, { Filter } from "./TodoFilters";
import { Loader2 } from "lucide-react";
import TodoItem from "./TodoItem";
import { Button } from "../ui/button";

export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch("/api/todos");
        const data = await res.json();
        console.log("data reçue :", data);
        setTodos((data.todos ?? []).filter(Boolean));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const handleAdd = (todo: Todo) => {
    setTodos((prev) => [todo, ...prev]);
  };

  const handleToggle = async (todo: Todo) => {
    const res = await fetch(`/api/todos/${todo._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    const data = await res.json();
    console.log(data);
    if (!data.todo) return;
    setTodos((prev) => prev.map((t) => (t._id === todo._id ? data.todo : t)));
  };

  const handleEdit = async (id: string, title: string) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const data = await res.json();
    if (!data.todo) return;
    setTodos((prev) => prev.map((t) => (t._id === id ? data.todo : t)));
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const handleClearCompleted = async () => {
    const completed = todos.filter((t) => t.completed);
    await Promise.all(
      completed.map((t) => fetch(`/api/todos/${t._id}`, { method: "DELETE" })),
    );
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const counts = {
    all: todos?.length ?? 0,
    active: todos?.filter((t) => t?.completed === false).length ?? 0,
    completed: todos?.filter((t) => t?.completed === true).length ?? 0,
  };

  const filtered =
    todos?.filter((t) => {
      if (!t) return false; // ← élimine les undefined
      if (activeFilter === "active") return !t.completed;
      if (activeFilter === "completed") return t.completed;
      return true;
    }) ?? [];

  return (
    <>
      <p className="text-zinc-500 text-sm mb-8">
        {counts.active} tâche{counts.active !== 1 ? "s" : ""} restante
      </p>
      <TodoInput onAdd={handleAdd} />
      <TodoFilters
        filter={activeFilter}
        counts={counts}
        onChange={setActiveFilter}
      />
      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={20} className="animate-spin text-zinc-600" />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center py-16 text-zinc-600 text-sm">
          {activeFilter === "all"
            ? "Acune tâche. Ajoutez en une !"
            : activeFilter === "active"
              ? "Aucune tâche active."
              : "Aucune tâche complétée"}
        </p>
      ) : (
        <ul className="space-y-2">
          {filtered.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
      {counts.completed > 0 && (
        <div>
          <Button variant="destructive" onClick={handleClearCompleted}>
            Supprimé les tâches complétés ({counts.completed})
          </Button>
        </div>
      )}
    </>
  );
};

export default TodoList;
