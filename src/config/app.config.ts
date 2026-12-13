import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import { authRoutes } from "../module/auth";
import { userRoutes } from "../module/user";
import { errorHandler } from "../common/middleware";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
}));

app.get("/", (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({
        message: "hello"
    });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use(errorHandler);

export default app;