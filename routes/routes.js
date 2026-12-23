import express from "express";
import authCheck from "../middleware/auth.js";
import welcomeMessage from "../controllers/controller.js";

const router = express.Router();

router.get("/welcome", authCheck, welcomeMessage);

export default router;
