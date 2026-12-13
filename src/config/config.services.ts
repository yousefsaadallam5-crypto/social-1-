import dotenv from "dotenv";

dotenv.config();

export const config = {
    port: Number(process.env.PORT) || 3000,
    host: process.env.HOST || "0.0.0.0",
    mongoUrl: process.env.MONGO_URL || "",
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET || "",
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || "",
    emailUser: process.env.EMAIL_USER || "",
    emailPassword: process.env.EMAIL_PASSWORD || ""
};

if (!config.mongoUrl) {
    throw new Error("MONGO_URL is required");
}

if (!config.jwtAccessSecret || !config.jwtRefreshSecret) {
    throw new Error("JWT secrets are required");
}