import { Router } from "express";
import {login} from "../controller/authController.js";

const router = Router();

router.post("/login", login);
// router.get("/logout", logout);

export default router;