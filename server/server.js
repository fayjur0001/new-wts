import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());

// PostgreSQL connection
const db = new Pool({
  user: "postgres",
  host: "localhost",
  database: "wtsolvers",
  password: process.env.DB_PASSWORD,
  port: 5432,
});

// Test route
app.get("/", (req, res) => {
  res.send("Server is running");
});