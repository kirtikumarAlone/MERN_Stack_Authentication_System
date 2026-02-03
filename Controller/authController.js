const jwt = require('jsonwebtoken')
const User = require('../Module/UserModule');
const { success } = require('zod');

const generateToken = (userID) =>{
    return jwt.sign(
        { userId },
        process.env.key
    );
};

const register = async (req,res) =>{
    try{
        const {email, password} = req.body;

        const existinUser = await User.findOne({email})
        
        if(existinUser){
            return res.status(400).json({
                success:false,
                message:"User Already exist"
            })
        }

        const user = await User.create({
            email,
            password
        });

        const token = generateToken(user._id)

        res.status(201).json({
            success:true,
            message:"Register Successfull",
            data:{
                User:{
                    userID: user._id,
                    email:user.email
                },
                token
            }
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:"sever error",
            error:err
        })
    }
}

const login = async (req,res) =>{
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email})
        
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User not  exist"
            })
        }

        const isPassword = await user.comparePassword(password)

        if(!isPassword){
            return res.status(401).json({
                success:false,
                message:"password wrong"
            })
        }
        const token = generateToken( user._id)
        
        res.status(201).json({
            success:true,
            message:"login Successfull",
            data:{
                User:{
                    userID: user._id,
                    email:user.email
                },
                token
            }
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:"sever error",
            error:err
        })
    }
}


const getprofile = async (req,res)=>{
    try{
       res.status(200).json({
            success:true,
            data:{
                User:{
                    userID: user._id,
                    email: user.email
                }
            }
        }) 
    }catch(err){
        res.status(500).json({
            success:false,
            message:"sever error",
            error:err
        })
    }
}

module.exports = {
    register,
    login,
    getprofile
}