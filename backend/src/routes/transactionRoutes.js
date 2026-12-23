import { Router } from "express";
import {
  createTransaction,
  deleteTransaction,
  getTransaction,
  getTransactions,
  updateTransaction,
} from "../controllers/transactionController.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();

router.get("/", getTransactions);
router.get("/:id", validateId, getTransaction);
router.post("/", createTransaction);
router.put("/:id", validateId, updateTransaction);
router.delete("/:id", validateId, deleteTransaction);

export default router;
