const mongoose=require('mongoose');
const userSchema={
    name:{
        type:String,
        required:true,
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    createdAt:{
        type:String,
        default:Date.now()
    }
};

const User=new mongoose.model('user',userSchema);

module.exports=User;
