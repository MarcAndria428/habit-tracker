import { Todo } from "@/lib/models/todo";
import { connectDB } from "@/lib/mongodb";
import { Hono } from "hono";
import { env } from "hono/adapter";
import { zValidator } from "@hono/zod-validator";
import { createTodoSchema, updateTodoSchema } from "@/lib/validators";
import { handle } from "hono/vercel";
type EnvConfig = {
  MONGODB_URI: string;
};

const app = new Hono().basePath("/api");

// ─── GET /api/todos ───────────────────────────────────────────

app.get("/todos", async (c) => {
  const { MONGODB_URI } = env<EnvConfig>(c); // ← c obligatoire
  try {
    await connectDB(MONGODB_URI);
    const todos = await Todo.find().sort({ createdAt: -1 });
    return c.json({ todos: todos.filter(Boolean) });
  } catch (error) {
    return c.json(
      {
        message:
          error instanceof Error ? error.message : "Une erreur est survenue",
      },
      { status: 500 },
    );
  }
});

// ─── GET /api/todos/:id ───────────────────────────────────────

app.get("/todos/:id", async (c) => {
  const { MONGODB_URI } = env<EnvConfig>(c);
  try {
    await connectDB(MONGODB_URI);
    const todo = await Todo.findById(c.req.param("id"));
    if (!todo) return c.json({ message: "todo not found" }, { status: 404 });
    return c.json({ todo });
  } catch (error) {
    return c.json(
      {
        message:
          error instanceof Error ? error.message : "Une erreur est survenue",
      },
      { status: 500 },
    );
  }
});

// ─── POST /api/todos ──────────────────────────────────────────

app.post("/todos", zValidator("json", createTodoSchema), async (c) => {
  const { MONGODB_URI } = env<EnvConfig>(c);

  try {
    await connectDB(MONGODB_URI);
    const body = c.req.valid("json");
    const todo = await Todo.create(body);
    return c.json({ todo }, { status: 201 });
  } catch (error) {
    return c.json(
      {
        message:
          error instanceof Error ? error.message : "Une erreur est survenue",
      },
      { status: 500 },
    );
  }
});

// ─── PATCH /api/todos/:id ─────────────────────────────────────

app.patch("/todos/:id", zValidator("json", updateTodoSchema), async (c) => {
  const { MONGODB_URI } = env<EnvConfig>(c);
  try {
    await connectDB(MONGODB_URI);
    const todo = await Todo.findByIdAndUpdate(
      c.req.param("id"),
      c.req.valid("json"),
      { new: true }, // <- retourne le todo mis a jour
    );
    if (!todo) return c.json({ message: "Todo not found" }, { status: 404 });
    return c.json({ todo });
  } catch (error) {
    return c.json(
      {
        message:
          error instanceof Error ? error.message : "Une erreur est survenue",
      },
      { status: 500 },
    );
  }
});

// ─── DELETE /api/todos/:id ────────────────────────────────────

app.delete("/todos/:id", async (c) => {
  const { MONGODB_URI } = env<EnvConfig>(c);

  try {
    await connectDB(MONGODB_URI);

    const todo = await Todo.findByIdAndDelete(c.req.param("id"));

    if (!todo) return c.json({ message: "Todo not found" }, { status: 404 });

    return c.json({ success: true });
  } catch (error) {
    return c.json(
      {
        message:
          error instanceof Error ? error.message : "Une erreur est survenue",
      },
      { status: 500 },
    );
  }
});

export const GET = handle(app);
export const POST = handle(app);
export const PATCH = handle(app);
export const DELETE = handle(app);
