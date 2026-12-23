import { Router } from "express";
import {
  createTransaction,
  deleteTransaction,
  getTransaction,
  getTransactions,
  updateTransaction,
} from "../controllers/transactionController.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { requestLimiter, writeLimiter } from "../middleware/security.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();

router.use(requireAuth, requestLimiter, writeLimiter);

router.get("/", getTransactions);
router.get("/:id", validateId, getTransaction);
router.post("/", createTransaction);
router.put("/:id", validateId, updateTransaction);
router.delete("/:id", validateId, deleteTransaction);

export default router;
