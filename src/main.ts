import app from "./app";
import { connectDB } from "./database";
import { config } from "./config/config.services";

const startServer = async () => {
    try {
        await connectDB();
        app.listen(config.port, config.host, () => {
            console.log(`Server is running on port ${config.port}`);
        });
    } catch (error) {
        console.error("Server failed to start", error);
        process.exit(1);
    }
};

startServer();