const mongoose = require("mongoose")

const connectDB =  async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Successfully connected Mongodb");
        
    } catch (error) {   
        console.error("Unable to connect Mongodb")
        process.emit(1)
    }
};

module.exports = connectDB;

