import { sessionManager } from "../managers/SessionManager.js";

export const sessionService = {
	createSession() {
		return sessionManager.createSession();
	},

	getSession(id: string) {
		return sessionManager.getSession(id);
	},

	joinSession(id: string, name: string) {
		return sessionManager.joinSession(id, name);
	},

	listSessions() {
		return sessionManager.getAllSessions();
	}
};
