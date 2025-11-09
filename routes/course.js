const { Router }= require("express");
const courseRouter=Router();

courseRouter.post("/course/purchase", (req,res)=>{
    res.json({

    })
})

courseRouter.get("/course/preview", (req,res)=>{
    res.json({
        
    });
});

module.exports={
    courseRouter: courseRouter
}