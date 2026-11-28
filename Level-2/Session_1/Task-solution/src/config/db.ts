import mongoose from "mongoose";
import { Response,Request } from "express";







export const connectDB = async (): Promise<void> => {
  // TODO: read process.env.MONGO_URI
  // TODO: connect with mongoose, log success
  // TODO: on failure log the error and exit the process (process.exit(1))
try{


  await mongoose.connect(process.env.MONGO_URI as string)
   console.log("sucessfully connected to the database")

}


catch(err){
  console.log(`error in server and err is `+err)
  process.exit(1)

}


  throw new Error("Not implemented");
};
