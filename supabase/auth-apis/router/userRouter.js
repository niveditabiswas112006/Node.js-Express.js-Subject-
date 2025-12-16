const express=require('express');
const User=require('../models/user');
const bcrypt=require('bcryptjs')
const router=express.Router();

router.post('/register', async (request,response)=>{
    try{
        const {name,username,email,password}=request.body;

        const existingUsername=await User.findByUsername(username);

        if(existingUsername){
            return response.status(400).json({
                message:'Username already exists'
            });
        }

        const existingEmail=await User.findByEmail(email);

        if(existingEmail){
            return response.status(400).json({
                message:'Email already exists'
            });
        }

        const hashPassword=await bcrypt.hash(password,10);

        const newUser={
            name,
            username,
            email,
            password:hashPassword
        }

        const user=await User.create(newUser);
        if(!user){
            // creation failed (DB error) — return a 500 so client knows something went wrong
            return response.status(500).json({message: 'Failed to create user'});
        }
        return response.status(201).json({message:'User created successfully', userId: user.id});

    } catch (error) {
        console.error('Register error:', error && error.message ? error.message : error);
        response.status(500).send({error:'Internal Server Error'});
    }
});

module.exports=router;