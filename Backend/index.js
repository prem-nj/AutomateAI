import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import agentRouter from "./routes/agent.route.js";
import paymentRouter from "./routes/payment.route.js";
import integrationRouter from "./routes/integration.route.js"
import agentChatRouter from "./routes/agentChat.routes.js"


dotenv.config();

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json())

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials:true
}))

app.use(cookieParser())
app.use("/api/auth", authRouter)
app.use("/api/agents",agentRouter)
app.use("/api/payment",paymentRouter)
app.use("/api/integrations",integrationRouter)
app.use("/api/agent-chat", agentChatRouter);

app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  connectDb();
  console.log(`server running on ${port}`);
});
