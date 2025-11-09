const mongoose = require("mongoose");
// console.log("hie i am connected");
const Schema= mongoose.Schema;
const ObjectId= mongoose.ObjectId;

const userSchema=new Schema({
    email: {type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String
});

const adminSchema=new Schema({
    email:{type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String
});

const courseSchema=new Schema({
    title: String,
    desc: String,
    price: Number,
    imageUrl: String,
    adminId: ObjectId
});

const purchaseSchema=new Schema({
    courseId: ObjectId,
    userId: ObjectId
});

const userModel=mongoose.model("users",userSchema);
const adminModel=mongoose.model('admin',adminSchema);
const courseModel=mongoose.model('courses',courseSchema);
const purchaseModel=mongoose.model('purchases',purchaseSchema);

module.exports={
    userModel: userModel,
    adminModel: adminModel,
    courseModel: courseModel,
    purchaseModel: purchaseModel
}