require("dotenv").config();

const mongoose = require("mongoose");

async function main() {
    try {
        await mongoose.connect(process.env.ATLASDB_URL, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB connected successfully!");
    } catch (err) {
        console.log("MongoDB connection failed:");
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
}

main();