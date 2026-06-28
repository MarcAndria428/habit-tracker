// components/todos/TodoItem.tsx
"use client";

import { useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { Todo } from "./TodoList";

interface Props {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.title);

  const handleEdit = () => {
    if (!value.trim()) return;
    onEdit(todo._id, value.trim());
    setEditing(false);
  };

  return (
    <li
      className="group flex items-center gap-3 px-4 py-3 rounded-lg
                 bg-zinc-900 border border-zinc-800 hover:border-zinc-700
                 transition-colors"
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo)}
        className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
          todo.completed
            ? "bg-white border-white"
            : "border-zinc-600 hover:border-zinc-400"
        }`}
      >
        {todo.completed && (
          <Check size={11} className="text-zinc-950" strokeWidth={3} />
        )}
      </button>

      {/* Title ou input d'édition */}
      {editing ? (
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleEdit();
            if (e.key === "Escape") setEditing(false);
          }}
          className="flex-1 bg-transparent text-sm text-zinc-100
                     focus:outline-none border-b border-zinc-600"
        />
      ) : (
        <span
          className={`flex-1 text-sm transition-colors ${
            todo.completed ? "line-through text-zinc-600" : "text-zinc-200"
          }`}
        >
          {todo.title}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={handleEdit}
              className="p-1.5 rounded hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
            >
              <Check size={14} />
            </button>
            <button
              onClick={() => setEditing(false)}
              className="p-1.5 rounded hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 rounded hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(todo._id)}
              className="p-1.5 rounded hover:bg-zinc-700 text-zinc-400 hover:text-red-400 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
