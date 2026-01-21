import express from "express";
import { createAuthor, deleteAuthorById, getAllAuthors, updateAuthor } from "../controllers/AuthorController.js";


const router = express.Router();

router.post("/", createAuthor);
router.put("/:id", updateAuthor);
router.get("/", getAllAuthors);
router.delete("/:Author_id", deleteAuthorById);

export default router;
