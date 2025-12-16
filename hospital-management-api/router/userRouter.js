const express = require('express');
const { response } = require('express');
const User = require('../models/user');
const brcypt = require('bcryptjs');

const router = express.Router();

//Register User
router.post('/register', async(request, response)=>{
    try{
        const{username, email, password}=request.body;

        const existingUsername=await User.findOne({username:username});
        if(existingUsername){
            return response.status(409).json({
                message:"Username already exists"
            });
        }

        const existingEmail=await User.findOne({email:email});
        if(existingEmail){
            return response.status(409).json({
                message:"Email already exists"
            });
        }

        const hashedPassword=await brcypt.hash(password,10);

        const newUser={
            username:username,
            email:email,
            password:hashedPassword
        };

        const user=User(newUser);
        await user.save();

        response.status(201).json({
            message:"User registered successfully", user:user});
    }
    catch(error){
        response.status(500).json({message:"Internal server error"});
    }
});

//Login User
router.post('/login', async(request, response)=>{
    try{
        const{username,password}=request.body;  

        const user=await User.findOne({username:username});
        if(!user){
            return response.status(404).json({message:"User not found"});
        }

        const isPasswordValid=await brcypt.compare(password,user.password);
        if(!isPasswordValid){
            return response.status(401).json({message:"Invalid password"});
        }

        response.status(200).json({message:"Login successful", user:user}); 
    }
    catch(error){
        response.status(500).json({message:"Internal server error"});
    }
});

module.exports = router;