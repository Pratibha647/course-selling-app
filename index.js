require('dotenv').config()

const express=require("express");
const app=express();
const jwt=require("jsonwebtoken");
const JWT_SECRET="pratibhalovesherself";
const mongoose=require("mongoose");

const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter } = require("./routes/admin");
app.use(express.json());

app.use("/user", userRouter);  //all the request that comes in '/user' endpoint will further be handled by userRouter
app.use("/course", courseRouter);
app.use("/admin", adminRouter);

async function main(){ //until the databse is connected don't start listing in the port
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000);
    console.log("listing on port 3000");
}

main();