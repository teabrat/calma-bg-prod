import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import classesRouter from "./classes";
import bookingsRouter from "./bookings";
import membersRouter from "./members";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(classesRouter);
router.use(bookingsRouter);
router.use(membersRouter);
router.use(statsRouter);

export default router;
