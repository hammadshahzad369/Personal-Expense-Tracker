import { connectDB } from "../config/db.js";
import Transaction from "../models/Transaction.js";
import { validateTransaction } from "../utils/validateTransaction.js";

// Every query includes the logged-in user, so nobody can reach another person's records.
export async function getTransactions(req, res, next) {
  try {
    await connectDB();
    const transactions = await Transaction.find({ user: req.userId }).sort({ date: -1, createdAt: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
}

export async function getTransaction(req, res, next) {
  try {
    await connectDB();
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.userId });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
}

export async function createTransaction(req, res, next) {
  try {
    const { data, errors, isValid } = validateTransaction(req.body);
    if (!isValid) return res.status(400).json({ message: "Validation failed", errors });

    await connectDB();
    const transaction = await Transaction.create({ ...data, user: req.userId });
    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
}

export async function updateTransaction(req, res, next) {
  try {
    const { data, errors, isValid } = validateTransaction(req.body);
    if (!isValid) return res.status(400).json({ message: "Validation failed", errors });

    await connectDB();
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      data,
      { returnDocument: "after", runValidators: true }
    );
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
}

export async function deleteTransaction(req, res, next) {
  try {
    await connectDB();
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}
