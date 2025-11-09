const jwt=require("jsonwebtoken");
const {JWT_USER_PASSWORD}=require("../config");

function userMiddleware(req,res,next){
    const token=req.headers.token;
    const decodeInfo=jwt.verify(token, JWT_USER_PASSWORD);

    if(decodeInfo){
        req.userId=decodeInfo.id;
        next();
    }else{
        res.status(403).json({
            message: "You are not signed in"
        })
    }
}

module.exports={
    userMiddleware:userMiddleware
}