import express from "express";
import cors from "cors";
import sessionRoutes from "./routes/session.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
	res.json({ message: "Backend is running" });
});

app.use("/api/sessions", sessionRoutes);

app.use(errorMiddleware);
