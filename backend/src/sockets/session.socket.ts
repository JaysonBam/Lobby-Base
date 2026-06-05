import type { Server, Socket } from "socket.io";
import { sessionManager } from "../managers/SessionManager.js";

export function registerSessionSocket(io: Server, socket: Socket) {
	socket.on("join-session-room", (sessionId: string) => {
		socket.join(sessionId);

		const session = sessionManager.getSession(sessionId);

		if (session) {
			io.to(sessionId).emit("session-updated", session);
		}
	});

	socket.on("session-action", ({ sessionId, action }) => {
		const session = sessionManager.getSession(sessionId);

		if (!session) return;

		session.lastActiveAt = Date.now();

		io.to(sessionId).emit("session-action-received", {
			sessionId,
			action
		});
	});
}
