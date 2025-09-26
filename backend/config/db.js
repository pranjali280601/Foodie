import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGOOSE_URI);
        console.log("DB Connected");
    } catch(err){
        console.log("DB Error : "+err);
    }
}