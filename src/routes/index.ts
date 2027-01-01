import { Router } from "express";
import usersRoutes from './usersRouter.js'
import authRoutes from './authRouter.js'
import { VerifyUser } from "../utils/helper.js";

const router = Router();

router.use("/user", VerifyUser ,usersRoutes);
router.use("/auth", authRoutes);

export default router;