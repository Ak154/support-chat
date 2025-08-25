// import mongoose from "mongoose";
// import dontenv from "dotenv";
// dontenv.config();

// const connect = mongoose.connect(process.env.MONGO_URI);

// const connection = mongoose.connection;

// connection.on("connected", () => {
//   console.log("Dtabase connected");
// });

// connection.on("error", (err) => {
//   console.log("error in db connection", err);
// });

// export default mongoose

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const dbconfig = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    // Add this line to print the database name
    console.log(
      `Database connected successfully to: ${mongoose.connection.db.databaseName}`
    );
  } catch (err) {
    console.error("Error in database connection:", err);
    process.exit(1);
  }
};

export default dbconfig;
