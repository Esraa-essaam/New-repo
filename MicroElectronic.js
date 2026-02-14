require("dotenv").config();
const { json } = require("body-parser");
const express = require ("express");
const app = express();
app.use(express,json());

const mongoose = require("mongoose")


async function dbConnection() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/firstApp");
    console.log("DB connected");
  } catch (error) {
    console.log("DB Error:", error.message);
  }
}

 dbConnection()

 const port = process.env.PORT || 3000;

 app.listen(port,()=>
{
    console.log (`server running on port ${port}`)
})