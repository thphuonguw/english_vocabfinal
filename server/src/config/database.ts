import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/english_vocab_db';
        
        // Add SSL options for MongoDB Atlas
        const options: mongoose.ConnectOptions = {
            retryWrites: true,
            w: 'majority' as any
        };
        
        await mongoose.connect(mongoURI, options);
        console.log("MongoDB Connected!");
    } catch (error) {
        console.error("MongoDB Atlas connection failed, trying local MongoDB...");
        
        try {
            // Try local MongoDB as fallback
            await mongoose.connect('mongodb://localhost:27017/english_vocab_db');
            console.log("MongoDB Connected to local instance!");
        } catch (localError) {
            console.error("Both Atlas and local MongoDB failed:", error);
            console.log("\nTo fix MongoDB connection:");
            console.log("1. For local MongoDB: Install and start MongoDB locally");
            console.log("2. For MongoDB Atlas: Add your IP to whitelist at https://www.mongodb.com/docs/atlas/security-whitelist/");
            console.log("3. Check your MONGODB_URI in .env file");
            console.log("4. For SSL issues, try adding ?ssl=true&sslValidate=false to your connection string");
            process.exit(1);
        }
    }
};

export default connectDB;