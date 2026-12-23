import mongoose from "mongoose";

export const CATEGORIES = ["Food", "Travel", "Bills", "Other"];
export const TYPES = ["Income", "Expense"];

const transactionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    amount: { type: Number, required: true, min: 0.01 },
    category: { type: String, required: true, enum: CATEGORIES },
    date: { type: Date, required: true },
    type: { type: String, required: true, enum: TYPES },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model("Transaction", transactionSchema);
