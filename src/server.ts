import express from "express";
import userRoutes from "./routes/userRoutes";
import errorHandler from "./middlewares/errorHandler";
import { connectDB } from "./config/db";

const app = express();

connectDB();

app.use(express.json());

app.use("/api/users", userRoutes);

app.use(errorHandler);

export default app;
