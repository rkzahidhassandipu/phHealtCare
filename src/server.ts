import * as dotenv from "dotenv";
import app from "./app";
import { envVars } from "./config/env";
import { seedSuperAdmin } from "./app/utils/seed";

// .env লোড
dotenv.config();

const PORT = envVars.PORT || 5000; // envVars.PORT থেকে port নাও, default 5000

const bootstrap = async () => {
    try {
        await seedSuperAdmin()
        app.listen(PORT, () => {
            console.log(`PH Healt Care Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.log(error);
    }
};

// Start server
bootstrap();