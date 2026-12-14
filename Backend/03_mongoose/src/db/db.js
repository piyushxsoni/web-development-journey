const mongoose = require("mongoose");

async function connectDB(){
   await mongoose.connect("mongodb+srv://yt:gpzaSmwSdtPrXNNb@backend.qdqxmsz.mongodb.net/halley")

   console.log("Connected to DB")
    
}

module.exports =  connectDB