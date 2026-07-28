import express from "express";
import { askAI } from "../controllers/aiController.js";

const router = express.Router();

// POST /api/ai
router.post("/", askAI);

export default router;