import mongoose from "mongoose";
export const connectDb = async () => {
  try {
    const { connection } = await mongoose.connect(
      process.env.MONGO_DB_URL as string,
      {
        dbName: "work_manager",
      },
    );
    console.log("✅ MongoDB connected successfully", connection.host);
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
  }
};
