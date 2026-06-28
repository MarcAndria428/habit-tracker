import * as z from "zod";

const Todo = z.object({
  _id: z.string(),
  title: z.string().min(4).max(100),
  completed: z.boolean().default(false),
  createdAt: z.string(),
});

// ✅ on omet les champs générés automatiquement par MongoDB/Mongoose
export const createTodoSchema = Todo.omit({
  _id: true,
  createdAt: true,
});

// ✅ pour le update, tout est optionnel sauf _id et createdAt
export const updateTodoSchema = Todo.omit({
  _id: true,
  createdAt: true,
}).partial(); // ← .partial() rend title et completed optionnels

export type TodoType = z.infer<typeof Todo>;
