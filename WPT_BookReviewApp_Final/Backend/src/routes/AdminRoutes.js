import express from "express";
import { registerAdmin } from "../controllers/AdminController.js";
import { verifyToken, authorize } from "../middlewares/VerifyToken.js";
import { ROLES } from "../constants/RoleConstants.js";
import { login } from "../controllers/LoginController.js";

const router = express.Router();

router.post("/admin/register",  registerAdmin);
router.post("/", login);

router.get("/admin/dashboard", verifyToken, authorize([ROLES.ADMIN]), (request, response) => {
  response.send({ message: "Welcome Admin!", adminId: request.loggedInAdminId });
});

export default router;
