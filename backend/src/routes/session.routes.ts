import { Router } from "express";
import {
	createSession,
	getSession,
	joinSession,
	listSessions
} from "../controllers/session.controller.js";

const router = Router();

router.get("/", listSessions);
router.post("/", createSession);
router.get("/:id", getSession);
router.post("/:id/users", joinSession);

export default router;
