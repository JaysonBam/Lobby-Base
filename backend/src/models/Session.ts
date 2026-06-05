import type { User } from "./User.js";

export type Session = {
	id: string;
	users: User[];
	state: "waiting" | "active" | "ended";
	createdAt: number;
	lastActiveAt: number;
};
