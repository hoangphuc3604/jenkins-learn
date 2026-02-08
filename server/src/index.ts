import express, { Express, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server");
});

app.get("/api/dashboard", (req: Request, res: Response) => {
  const data = {
    message: "Welcome to the Dashboard API",
    users: 150,
    activeSessions: 23,
    status: "healthy",
    timestamp: new Date().toISOString()
  };
  res.json(data);
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
