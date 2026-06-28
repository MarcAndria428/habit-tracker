"use client";

import { useState } from "react";
import { Loader2, Plus } from "lucide-react";
import { Todo } from "./TodoList";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface Props {
  onAdd: (todo: Todo) => void;
}

const TodoInput = ({ onAdd }: Props) => {
  const [input, setInput] = useState("");
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    if (!input.trim()) return;
    setAdding(true);
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: input.trim() }),
      });
      const data = await res.json();
      onAdd(data.todo);
      setInput("");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="flex gap-2 mb-6">
      <Input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        placeholder="Ajouter une tâche..."
        className="flex-1 rounded-lg px-4 py-2.5 transition-colors"
      />
      <Button
        onClick={handleAdd}
        disabled={adding || !input.trim()}
        className=""
      >
        {adding ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <Plus size={15} />
        )}
        Ajouter
      </Button>
    </div>
  );
};

export default TodoInput;
