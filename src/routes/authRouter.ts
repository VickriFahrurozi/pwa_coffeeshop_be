import { Router } from "express";
import { testConnection , createUser} from "../controller/authController.js";

const router = Router();

router.get("/testConnection", testConnection);
router.post("/user", createUser);

export default router;