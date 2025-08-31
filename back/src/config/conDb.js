require("dotenv").config();
const mongoose = require("mongoose");

const conDb = async () => {

    //const uri = "mongodb+srv://:9vUMXYicQzIY6Xff@cluster0.r2zzk.mongodb.net/moviesdb?retryWrites=true&w=majority&appName=Cluster0";
    const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

    const uri = process.env.MONGO_URI;



    await mongoose.connect(uri, clientOptions);

}

module.exports = conDb;