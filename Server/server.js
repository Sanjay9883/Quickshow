import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { clerkMiddleware } from '@clerk/express'
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js"

dotenv.config();

const app = express();
const port = 4000;

await connectDB();

//Middleware
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

//API Routes 
app.get("/", (req, res) => {
  res.send("Server Is Live");
});
app.use("/api/inngest", serve({ client: inngest, functions }));

app.listen(port, () =>
 console.log(`Example app listening on  http://localhost:${port}`)
);
