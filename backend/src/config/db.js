const mongoose = require("mongoose");

const connectToDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB is connected");
    } catch (error) {
        console.log("MongoDB is disconnected:", error.message);
        throw error;
    }
};

module.exports = connectToDB;