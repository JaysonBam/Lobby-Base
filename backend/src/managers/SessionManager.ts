import type { Session } from "../models/Session.js";
import type { User } from "../models/User.js";
import { createId } from "../utils/id.js";

export class SessionManager {
	private sessions = new Map<string, Session>();

	createSession(): Session {
		const session: Session = {
			id: createId(),
			users: [],
			state: "waiting",
			createdAt: Date.now(),
			lastActiveAt: Date.now()
		};

		this.sessions.set(session.id, session);
		return session;
	}

	getSession(sessionId: string): Session | undefined {
		return this.sessions.get(sessionId);
	}

	joinSession(sessionId: string, name: string): User | null {
		const session = this.sessions.get(sessionId);
		if (!session || session.state !== "waiting") return null;

		const user: User = {
			id: createId(),
			name
		};

		session.users.push(user);
		session.lastActiveAt = Date.now();

		return user;
	}

	getAllSessions(): Session[] {
		return Array.from(this.sessions.values());
	}

	removeInactiveSessions(maxAgeMs: number): void {
		const now = Date.now();

		for (const [id, session] of this.sessions.entries()) {
			if (now - session.lastActiveAt > maxAgeMs) {
				this.sessions.delete(id);
			}
		}
	}
}

export const sessionManager = new SessionManager();
