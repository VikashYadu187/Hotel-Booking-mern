import mongoose from "mongoose";

mongoose.connection.on('connected', () => console.log("Database Connected"));

// Reused across requests while the (serverless) instance stays warm
let connectionPromise = null;

const connectDB = () => {

    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(process.env.MONGODB_URI, {
                // Set here instead of appending it to the URI, so a trailing "/" or
                // query string in MONGODB_URI can't produce a wrong database name
                dbName: "hotel-booking",
                serverSelectionTimeoutMS: 8000,
            })
            .catch((error) => {
                // Forget the failed attempt so the next request tries again
                connectionPromise = null;
                throw error;
            });
    }

    return connectionPromise;

};

export default connectDB;
// Note: Do not use the '@' symbol in your database user's password.
