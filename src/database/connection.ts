import mongoose from "mongoose";
import { config } from "../config/config.services";

export const connectDB = async () => {
    try {
        await mongoose.connect(config.mongoUrl);
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Failed", error);
        process.exit(1);
    }
};