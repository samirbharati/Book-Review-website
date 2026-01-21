import express from "express";
import { createPublisher, deletePublisherById, getAllPublishers } from "../controllers/PublisherController.js";


const router = express.Router();

router.post("/", createPublisher);
router.get("/", getAllPublishers);
router.delete("/:Publisher_Id", deletePublisherById);

export default router;
