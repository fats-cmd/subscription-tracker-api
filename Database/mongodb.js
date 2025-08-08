import mongoose from "mongoose";

import { DB_URI, NODE_ENV } from "../config/env.js";

if (!DB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.<development/production>.local"
  );
}

// Connect to MongoDB

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log(`connected to db in ${NODE_ENV} mode`);
    // useNewUrlParser: true,
    // useUnifiedTopology: true,
    // useFindAndModify: false,
    // useCreateIndex: true);
  } catch (error) {
    console.error(`Error  connecting to database: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
