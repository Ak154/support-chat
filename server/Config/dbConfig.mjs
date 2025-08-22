import mongoose from "mongoose";
import dontenv from "dotenv";
dontenv.config();

const connect = mongoose.connect(process.env.MONGO_URI);

const connection = mongoose.connection;

connection.on("connected", () => {
  console.log("Dtabase connected");
});

connection.on("error", (err) => {
  console.log("error in db connection", err);
});

export default mongoose