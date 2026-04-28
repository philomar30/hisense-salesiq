import { Router, type IRouter } from "express";
import healthRouter from "./health";
import scoresRouter from "./scores";
import contentRouter from "./content";
import categoriesRouter from "./categories";
import codesRouter from "./codes";
import authRouter from "./auth";
import usersRouter from "./users";
import chatRouter from "./chat";
import storageRouter from "./storage";
import handoutsRouter from "./handouts";
import productsRouter from "./products";
import settingsRouter from "./settings";
import trainingRouter from "./training";

const router: IRouter = Router();

router.use(healthRouter);
router.use(scoresRouter);
router.use(contentRouter);
router.use(categoriesRouter);
router.use(codesRouter);
router.use("/auth", authRouter);
router.use(usersRouter);
router.use(chatRouter);
router.use(storageRouter);
router.use(handoutsRouter);
router.use(productsRouter);
router.use(settingsRouter);
router.use(trainingRouter);

export default router;
