
import express from "express";

import {
  getSettings,
  saveSettings,
} from "../controllers/settingsController.js";

const router = express.Router();

// GET: Fetch viewer settings
router.get("/", getSettings);

// PUT: Save or update viewer settings
router.put("/", saveSettings);

export default router;
