import { Router } from "express";
import { testConnection } from "../controller/authController.js";

const router = Router();

router.get("/testConnection", testConnection);

export default router;