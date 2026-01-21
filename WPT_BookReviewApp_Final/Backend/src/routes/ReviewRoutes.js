import express from "express";
import { addReview, deleteReviewId, getAllReviews, getReviewById, getReviewsByBookId, updateReview } from "../controllers/ReviewController.js";
import { authorize, verifyToken } from "../middlewares/VerifyToken.js";
import { ROLES } from "../constants/RoleConstants.js";

const router = express.Router();


router.get("/:Review_Id", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), getReviewById);
router.get("/", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), getAllReviews);
router.get("/book/:Book_Id", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), getReviewsByBookId);
router.post("/add", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), addReview);
router.put("/:Review_Id", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), updateReview);
router.delete("/:Review_Id", verifyToken, authorize([ROLES.ADMIN, ROLES.USER]), deleteReviewId);



export default router;