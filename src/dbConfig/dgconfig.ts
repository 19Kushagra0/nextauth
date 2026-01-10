import mongoose from "mongoose";

export async function connect() {
  try {
    // Tells mongoose to connect to MongoDB
    // tell mongoose the address of the mongo db

    // because we are using typesript we have to give a garantee if process.env.MONGO_URI exist
    //  can also use if else instead of !
    mongoose.connect(process.env.MONGO_URI!);

    // Gets the current MongoDB connection object
    // which let you use many inbuild poperty of connection
    const connection = mongoose.connection;

    // if connection passed (status check)
    connection.on(`connected`, () => {
      console.log(`MongoDB connected`);
    });

    // if connection failed (status check and exit the database)
    // catches errors that happen after connection
    connection.on(`error`, (err) => {
      console.log(
        "Mongodb connection error, please make sure db is up running: " + err
      );
      process.exit();
    });

    // catches errors that happen before connection
  } catch (error) {
    console.log("Something went wrong in connecting to db");
    console.log(error);
  }
}
