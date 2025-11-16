import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from "./routes/posts.routes.js";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(postRoutes);
app.use(userRoutes);

const start = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://connNexaDB:EoFzzXVLU0CqZt07@connnexacluster.fwsdleo.mongodb.net/?appName=connNexaCluster"
    );
    console.log("Connected to MongoDB");

    app.listen(2025, () => {
      console.log("Server is running on http://localhost:2025");
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  }
};

start();
