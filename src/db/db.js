import dotenv from "dotenv"
import mongoose from "mongoose"

const connectDb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database connections SUCCEED !!")
    } catch (error) {
        console.log("Database connection FAILED !!", error)
        process.exit(1)
    }
}

export default connectDb;