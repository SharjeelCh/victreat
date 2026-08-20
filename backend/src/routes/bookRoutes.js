import { Router } from "express";
import asyncHandler from "../utils/asyncHandler.js";
import { listBooks } from "../controllers/bookController.js";

const router = Router();

router.get("/", asyncHandler(listBooks));

export default router;