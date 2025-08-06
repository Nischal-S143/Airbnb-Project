const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then((result)=>{
    console.log("Connect to MongoDB successfully!");
}).catch((error)=>{
    console.log("Failed to Connect to MongoDB ");
})

async function main(){
    await mongoose.connect(MONGO_URL);
}


const initDB = async ()=> {
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("database initialized with sample data");
}

initDB();