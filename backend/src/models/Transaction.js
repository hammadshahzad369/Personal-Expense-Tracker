import mongoose from "mongoose";

export const CATEGORIES = ["Food", "Travel", "Bills", "Other"];
export const TYPES = ["Income", "Expense"];

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    amount: { type: Number, required: true, min: 0.01 },
    category: { type: String, required: true, enum: CATEGORIES },
    date: { type: Date, required: true },
    type: { type: String, required: true, enum: TYPES },
  },
  {
    timestamps: true,
    versionKey: false,
    // The owner's id stays on the server.
    toJSON: {
      transform(doc, json) {
        delete json.user;
      },
    },
  }
);

export default mongoose.model("Transaction", transactionSchema);
