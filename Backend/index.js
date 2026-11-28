import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json())

app.use(cors({
  origin: "http://localhost:5173",
  credentials:true
}))

app.use(cookieParser())
app.use("/api/auth",authRouter)

app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  connectDb();
  console.log(`server running on ${port}`);
});
