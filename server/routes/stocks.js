import express from "express";

import {
  search,
  quote,
  company,
  chart,
} from "../controllers/stockController.js";


const router = express.Router();


// =============================
// Search Stocks
// =============================
router.get("/search", search);


// =============================
// Previous Close Price
// =============================
router.get("/quote/:symbol", quote);


// =============================
// Company Details
// =============================
router.get("/company/:symbol", company);


// =============================
// Historical Chart Data
// =============================
router.get("/chart/:symbol", chart);



export default router;