import mongoose, { Schema, model, models } from "mongoose";
import { TodoType } from "../validators";
// Interface TS todo

// Creation d'un schema Todo
const TodoSchema = new Schema<TodoType>(
  {
    title: { type: String, required: true, maxLength: 100 },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// Eviter les re-compilation en dev
export const Todo = models.Todo || model<TodoType>("Todo", TodoSchema);
