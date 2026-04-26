import mongoose from "mongoose";
import config from ".";

const dbConnect = async (): Promise<void> => {
  try {
    if (!config.database_url) {
      throw new Error("DATABASE_URL is not defined in environment variables");
    }

    // Optimization: ensures only schema fields are accepted
    mongoose.set("strictQuery", true);

    await mongoose.connect(config.database_url as string);

    console.log("🐘 MongoDB Connected Successfully");

    // Handling connection loss after initial connect
    mongoose.connection.on("error", (error) => {
      console.error("❌ MongoDB Connection Error:", error);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️ MongoDB Disconnected. Attempting to reconnect...");
    });
  } catch (err) {
    console.error("❌ Initial MongoDB connection failed:", err);
    throw err; // Throw to be caught in server.ts
  }
};

export default dbConnect;
