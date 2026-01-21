import express from "express";
import { getAllBooks, getBookById, addBook, deleteBookById, updateBook } from "../controllers/BookController.js";
import { authorize, verifyToken } from "../middlewares/VerifyToken.js";
import { ROLES } from "../constants/RoleConstants.js";

const router = express.Router();

router.get("/dashboard", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), getAllBooks);
router.get("/:Book_id", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), getBookById);
router.post("/add", verifyToken, authorize([ROLES.ADMIN]), addBook);
router.delete("/:Book_id", verifyToken, authorize([ROLES.ADMIN]), deleteBookById);
router.put("/:Book_Id", verifyToken, authorize([ROLES.ADMIN]), updateBook);

export default router;