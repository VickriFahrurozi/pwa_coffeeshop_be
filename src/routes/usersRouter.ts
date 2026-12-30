import { Router } from "express";
import {createUser ,getUser , getUserById , deleteUser ,updateUser} from "../controller/usersController.js";

const router = Router();

router.post("/", createUser);
router.get("/", getUser);
router.get("/:id", getUserById);
router.delete("/:id", deleteUser);
router.put("/:id", updateUser);

export default router;