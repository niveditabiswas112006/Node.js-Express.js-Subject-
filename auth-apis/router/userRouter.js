const express=require('express');
const { response } = require('express');
const User=require('../models/user');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken')

const router=express.Router();

router.post('/register',async(request,response)=>{
    try{
        const {name,username,email,password}=request.body;

        const existingUsername=await User.findOne({username:username});

        if(existingUsername) {
            return response.status(409).json({
                message:"Username already exists",
            });
        }

        const existingEmail = await User.findOne({ email:email });

        if(existingEmail) {
            return response.status(409).json({
                message:"Email already exists",
            });
        };

        const hashPassword= await bcrypt.hash(password,10);

        const newUser={
            name,
            username,
            email,
            password:hashPassword
        };

        const user=User(newUser);
        await user.save();

        response.status(201).json({message:'USer created successfully', user:user});

    } catch (error) {
        response.status(500).json({message:error.nessage});
    }
});

router.post('/login',async(request,response)=>{
    try{
        const {username,password}=request.body;

        const user=await User.findOne({username:username});

        if(!user){
            return response.status(401).json({message:'Incorrect username'})
        }

        const isMatch=await bcrypt.compare(password,user.password);

        if(!isMatch){
            return response.status(401).json({message:"Incorrect Password"});
        }

        const token = jwt.sign(
            {
                userID: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
            },
            "itm",
            {expiresIn: "1h"}
        );

        response.status(200).json({message: "Login successful", token});
    } catch (error) {
        response.status(500).json({message: error.message});
    }
});

//for profile router we used json web token to verify the useru
router.get('/profile', (request, response) => {
    try {
        const { token } = request.headers.token;
        if (!token) {
            return response.status(403).send({ message: 'Unauthorized' });
        }

        const decodedToken = jwt.verify(token, "itm");
        if (!decodedToken) {
            return response.status(404).send({ message: 'Token is invalid' });
        }

        const user = user.findbyId(decodedToken.userId);
        if (!user) {
            return response.status(404).send({ message: 'User not found' });
        }

        response.status(200).send({ message: 'Profile retrieved successfully', user });
    } catch (error) {
        response.status(500).send({ message: 'Internal server error' });
    }
});

module.exports = router;