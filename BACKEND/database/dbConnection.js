import mongoose from "mongoose";

export const dbConnection = () =>{
    mongoose.connect(process.env.MONGO_URI)
    .then((c)=>{
        console.log(`MongoDB connected with ${c.connection.host}`);
    })
    .catch((e)=>{
        console.log(e);
    })
}

export default dbConnection;