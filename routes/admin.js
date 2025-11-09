const { Router } = require("express");
const adminRouter = Router();
const { adminModel, courseModel } = require("../db");
const jwt = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD}=require("../config");
const {adminMiddleware}=require("../middleware/admin");  


// function auth(req, res, next){
//     const token=req.headers.token
//     const decodeInfo=jwt.verify(token, JWT_SECRET);

//     if(decodeInfo){
//         req.userId=decodeInfo.id;
//         next();
//     }else{
//         res.status(403).json({
//             message: "Incorrect Credentials"
//         });
//     }
// }

adminRouter.post("/signup", async(req,res)=>{
    const {email, password, firstName, lastName}=req.body;

    try{
        await adminModel.create({
            email,
            password,
            firstName,
            lastName
        })
    }catch (e){
        res.status(403).json({
            message: "Signup failed"
        })
    }
    res.json({
        message: "Signup Successfull"
    })
})

adminRouter.post("/signin", async(req,res)=>{
    const {email,password}=req.body;

    const admin=await adminModel.findOne({
        email:email,
        password:password
    })

    if(admin){
        const token=jwt.sign({
            id: admin._id
        }, JWT_ADMIN_PASSWORD);

        res.json({
            message: "SignIn Successfull",
            token: token
        })
    }else{
        res.status(403).json({
        message: "Incorrect Credentials"
    })
    }

})

adminRouter.post("/createCourse", adminMiddleware, async (req,res)=>{
    const adminId=req.admin_Id;
    const {title, desc, price, imageUrl}=req.body;

    const course=await courseModel.create({
        title:title,
        desc: desc,
        price: price,
        imageUrl: imageUrl, 
        adminId: adminId
    })

    res.json({
        message: "Course Created",
        courseId: course._id
    })
})

adminRouter.put("/changeCourse",adminMiddleware, async(req,res)=>{
    const adminId=req.admin_Id;

    const {title, desc, price, imageUrl, courseId}=req.body;
// we have to check that the courseId(course) is created by that paticular admin or else they are not allowed to change the course of others
    const course=await courseModel.updateOne({
        _id:courseId,
        adminId:adminId
    },{
        title:title,
        desc: desc,
        price: price,
        imageUrl: imageUrl, 
        adminId: adminId
    })
    res.json({
        message: "Course changed successfully",
        courseId: course._id
    });
});

adminRouter.get("/getCourse", adminMiddleware,async (req,res)=>{
    const adminId=req.admin_Id;
    const courses=await courseModel.find({
        adminId:adminId
    });
    res.json({
        message: "Your courses are",
        courses: courses
    })
})

module.exports={
    adminRouter: adminRouter
}