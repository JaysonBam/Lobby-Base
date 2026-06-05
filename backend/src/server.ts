import "dotenv/config";
import http from "http";
import { Server } from "socket.io";
import { app } from "./app.js";
import { registerSessionSocket } from "./sockets/session.socket.js";
import { sessionManager } from "./managers/SessionManager.js";

const PORT = Number(process.env.PORT) || 3000;

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
	cors: {
		origin: "*"
	}
});

io.on("connection", socket => {
	console.log("User connected:", socket.id);

	registerSessionSocket(io, socket);

	socket.on("disconnect", () => {
		console.log("User disconnected:", socket.id);
	});
});

setInterval(() => {
	sessionManager.removeInactiveSessions(1000 * 60 * 30);
}, 1000 * 60 * 5);

httpServer.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
