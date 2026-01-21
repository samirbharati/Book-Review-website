import express from "express";
import { addContactMessage } from "../controllers/ContactController.js";

const router = express.Router();

router.post("/add", addContactMessage);

export default router;
