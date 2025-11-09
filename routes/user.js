const { Router } = require("express");
const userRouter=Router();
const { userModel, purchaseModel }=require("../db");
const jwt=require("jsonwebtoken");
const {JWT_USER_PASSWORD}=require("../config");
const {userMiddleware}=require("../middleware/user"); 
const user = require("../middleware/user");

userRouter.post("/signup", async(req,res)=>{
    // const { email, password, firstName, lastName } = req.body //destructuring 
    // TODO: add zod validation &&&&&&& hash the password using bcrypt

    const email=req.body.email;
    const password=req.body.password;
    const firstName= req.body.firstName;
    const lastName=req.body.lastName;

    try{
        await userModel.create({
            email: email,
            password: password,
            firstName: firstName,
            lastName: lastName
        })
    }catch(e){
        console.log("Error while pushing into the db");
        res.json({
            message:"User already exists!"
        })
    }

    res.json({
        message: "Signup successfull !!"
    })
})

userRouter.post("/signin", async(req,res)=>{
    // take email, password as input
    const {email, password}=req.body;

    // find the same in user db 
    const user=await userModel.findOne({
        email: email,
        password:password
    })
    // TODO: compare the userPassword && hashedPassword
    // if user exists, create a jwt for the user and return them back
    if(user){
        const token=jwt.sign({
            id: user._id
        }, JWT_USER_PASSWORD);

        res.json({
            message: "signin Successfull",
            token: token
        })
    }else{
        res.status(403).json({
        message: "Signin failed"
    })
    }
    
})

userRouter.get("/purchases", userMiddleware, (req,res)=>{
    const userId=req.userId;
    const purchases=purchaseModel.find({
        userId: userId //left side we find in schema & right side one is the one coming in req
    })
    const courses=[];
    for(let i=0; i<purchases.length; i++){
        courses.push(purchases[i].couseId);
    }
    res.json({
        courses:courses
    })
    console.log("returned");
})

module.exports={
    userRouter: userRouter
}