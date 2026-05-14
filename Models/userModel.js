const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true,
        default:"User"
    },
    status:{
        type:String,
        required:true,
        default:"Pending"
    }
})
const users=mongoose.model("users",userSchema)

module.exports=users