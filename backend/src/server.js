import express from "express";
import dotenv   from "dotenv";
import cors from "cors";
import path from "path";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"
import { connectDB } from "./lib/db.js";
import { ENV } from "./lib/env.js";
const app = express()

const __dirname = path.resolve(); 
const PORT = ENV.PORT;
app.use(cors({
  origin: 'http://localhost:5174',
  credentials: true
}));

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));


app.use("/api/auth",authRoutes);
app.use("/api/messages",messageRoutes);


if (ENV.NODE_ENV === "production") {
 
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

 app.get(/.*/, (_, res) => {
  res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
});

}
app.listen(PORT,()=>{
    console.log("server is running on port 3000");
    connectDB();
})