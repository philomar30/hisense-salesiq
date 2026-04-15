import { Router, type IRouter } from "express";
import healthRouter from "./health";
import scoresRouter from "./scores";
import contentRouter from "./content";
import categoriesRouter from "./categories";
import codesRouter from "./codes";

const router: IRouter = Router();

router.use(healthRouter);
router.use(scoresRouter);
router.use(contentRouter);
router.use(categoriesRouter);
router.use(codesRouter);

export default router;
