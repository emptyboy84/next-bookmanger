import mongoose from "mongoose";



export const connectDB = async () => {//

   const { MONGODB_URI } = process.env;
   await mongoose.connect(process.env.MONGODB_URI as string);//DB에접속
   console.log("MongoDB connected");

}