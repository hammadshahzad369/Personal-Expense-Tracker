import { CATEGORIES, TYPES } from "../models/Transaction.js";

const MAX_AMOUNT = 10_000_000_000;

// JavaScript turns 2026-02-31 into 3 March, so compare the result with the input.
function isRealDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Returns the cleaned values and one message for each invalid field.
export function validateTransaction(body) {
  const { title, amount, category, date, type } = body ?? {};
  const errors = {};

  // Line breaks and other invisible control characters become spaces.
  const cleanTitle =
    typeof title === "string" ? title.replace(/\p{Cc}/gu, " ").trim() : "";
  if (!cleanTitle) errors.title = "Title is required";
  else if (cleanTitle.length > 100) errors.title = "Title must be 100 characters or less";

  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    errors.amount = "Amount must be a number";
  } else if (amount <= 0) {
    errors.amount = "Amount must be greater than 0";
  } else if (amount < 0.01) {
    errors.amount = "Amount must be at least 0.01";
  } else if (amount >= MAX_AMOUNT) {
    errors.amount = "Amount is too large";
  }

  if (!CATEGORIES.includes(category)) {
    errors.category = "Category must be Food, Travel, Bills or Other";
  }
  if (!isRealDate(date)) errors.date = "A valid date is required";
  if (!TYPES.includes(type)) errors.type = "Type must be Income or Expense";

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    data: { title: cleanTitle, amount, category, date, type },
  };
}
