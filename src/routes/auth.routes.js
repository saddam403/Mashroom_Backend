

import express from "express";
//import { loginAdmin, getMe } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getMe, loginAdmin } from "../controllers/authController.js";
//import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/me", authMiddleware, getMe);

export default router;
