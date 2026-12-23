import { Router } from "express";
import { getCurrentUser, logIn, logOut, signUp } from "../controllers/authController.js";
import { authLimiter } from "../middleware/security.js";

const router = Router();

router.get("/me", getCurrentUser);
router.post("/signup", authLimiter, signUp);
router.post("/login", authLimiter, logIn);
router.post("/logout", logOut);

export default router;
