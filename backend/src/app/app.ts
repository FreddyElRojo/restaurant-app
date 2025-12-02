import express from "express";
import cors from "cors";
import morgan from "morgan";

// Routers
import roomRouter from "../modules/rooms/room.router"

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Routers

app.use("/api/rooms", roomRouter);


export default app;
