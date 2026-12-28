import { Router } from "express";
import {createUser ,getUser} from "../controller/usersController.js";

const router = Router();

router.post("/", createUser);
router.get("/", getUser);

export default router;