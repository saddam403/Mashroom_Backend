import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/multer.js";
import {
  getActiveSlides,
  createSlide,
  updateSlide,
  deleteSlide,
} from "../controllers/carousel.controller.js";

const router = express.Router();

// public
router.get("/", getActiveSlides);

// admin
router.post("/", authMiddleware, upload.single("image"), createSlide);
router.put("/:id", authMiddleware, upload.single("image"), updateSlide);
router.delete("/:id", authMiddleware, deleteSlide);

export default router;
