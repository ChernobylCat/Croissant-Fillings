import mongoose, { model, models, Schema } from "mongoose";

const TodolistSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

const TodolistModel = models?.Todolist || model("Todolist", TodolistSchema);

export default TodolistModel;
