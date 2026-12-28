import { Router } from "express";
import usersRoutes from './usersRouter.js'

const router = Router();

router.use("/user", usersRoutes);

export default router;