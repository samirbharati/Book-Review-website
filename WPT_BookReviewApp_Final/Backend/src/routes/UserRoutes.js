import express from "express";
import { verifyToken } from "../middlewares/VerifyToken.js";
import { registerUser } from "../controllers/UserController.js";
import { login } from "../controllers/LoginController.js";

const router = express.Router();

router.post("/user/register", registerUser);
router.post("/", login);

router.get("/user/dashboard", verifyToken, (request, response) => {
  response.send({ message: "Welcome User!", userId: request.loggedInUserId });
});

export default router;