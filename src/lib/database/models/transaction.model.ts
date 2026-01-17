import mongoose, { model, models, Schema } from "mongoose";

const TransactionSchema = new Schema({
  plan: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

const TransactionModel =
  models?.Transaction || model("Transaction", TransactionSchema);

export default TransactionModel;
