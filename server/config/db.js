/*import mongoose from "mongoose";

//function to connect to the mongoDB database

const connectDB = async () => {
    mongoose.connection.on('connected', () => console.log('Database connected'))

        await mongoose.connect(`${process.env.MONGO_URI}`)
}

export default connectDB;
*/

import mongoose from "mongoose";

// function to connect to the mongoDB database
const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () =>
      console.log("Database connected")
    );

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
