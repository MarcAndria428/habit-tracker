"use client";

export type Filter = "all" | "active" | "completed";

interface Props {
  filter: Filter;
  counts: { all: number; active: number; completed: number };
  onChange: (f: Filter) => void;
}

const LABELS: Record<Filter, string> = {
  all: "Tous",
  active: "Actifs",
  completed: "Complétés",
};

const TodoFilters = ({ filter, counts, onChange }: Props) => {
  return (
    <div className="flex gap-1 mb-6 p-1 bg-zinc-900 rounded-lg w-fit">
      {(["all", "active", "completed"] as Filter[]).map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            filter === f
              ? "bg-zinc-700 text-white"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          {LABELS[f]}
          <span className="ml-1 5 text-zinc-500">{counts[f]}</span>
        </button>
      ))}
    </div>
  );
};

export default TodoFilters;
