import express from "express";
import Contact from "../models/Contact.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router = express.Router();

/**
 * GET all contacts (admin)
 */
router.get("/", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

/**
 * UPDATE or CREATE contact
 */
router.put("/:type", authMiddleware, async (req, res) => {
  const { type } = req.params;
  const { value } = req.body;

  const contact = await Contact.findOneAndUpdate(
    { type },
    { value },
    { upsert: true, new: true }
  );

  res.json(contact);
});

export default router;
