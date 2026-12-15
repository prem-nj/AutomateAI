import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";
import agentRouter from "./routes/agent.routes.js";
import paymentRouter from "./routes/payment.routes.js";]
import integrationRouter from "./routes/integration.routes.js"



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
app.use("/api/agent",agentRouter)
app.use("/api/payment",paymentRouter)
app.use("/api/integration",integrationRouter)

app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  connectDb();
  console.log(`server running on ${port}`);
});
