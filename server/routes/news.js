import express from "express";
import { getMarketNews } from "../controllers/newsController.js";

const router = express.Router();

// GET /api/news
router.get("/", getMarketNews);

export default router;