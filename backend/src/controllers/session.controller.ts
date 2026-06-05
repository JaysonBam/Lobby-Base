import type { Request, Response } from "express";
import { sessionService } from "../services/session.service.js";

export function createSession(req: Request, res: Response) {
	const session = sessionService.createSession();
	res.status(201).json(session);
}

export function getSession(req: Request, res: Response) {
	const sessionId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

	if (!sessionId) {
		return res.status(400).json({ message: "Session id is required" });
	}

	const session = sessionService.getSession(sessionId);

	if (!session) {
		return res.status(404).json({ message: "Session not found" });
	}

	res.json(session);
}

export function joinSession(req: Request, res: Response) {
	const { name } = req.body;
	const sessionId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

	if (!sessionId) {
		return res.status(400).json({ message: "Session id is required" });
	}

	if (typeof name !== "string" || !name.trim()) {
		return res.status(400).json({ message: "Name is required" });
	}

	const user = sessionService.joinSession(sessionId, name.trim());

	if (!user) {
		return res.status(404).json({ message: "Could not join session" });
	}

	res.status(201).json(user);
}

export function listSessions(req: Request, res: Response) {
	res.json(sessionService.listSessions());
}
