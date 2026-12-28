require("dotenv").config();

const app = require("./app");
const connectToDB = require("./config/db");

const { startFeeReminders } = require('./jobs/feeReminder');

startFeeReminders();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectToDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();