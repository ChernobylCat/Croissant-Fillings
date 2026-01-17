import mongoose, { model, models, Schema } from "mongoose";

const GeneratedImageSchema = new Schema({
  path: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  model: {
    type: String,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

const GeneratedImageModel =
  models?.GeneratedImage || model("GeneratedImage", GeneratedImageSchema);

export default GeneratedImageModel;
