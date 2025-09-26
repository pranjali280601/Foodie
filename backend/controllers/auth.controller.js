import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/token.js";
import { use } from "react";


const validateUserCreds = (fullName, email, password, mobile, role) => {

    if(password.length < 6)
        throw new Error("Password should be greater than 6 characters.");
    if(mobile.length != 10)
        throw new Error("Mobile number should be 10-digit long.");

    //implement passowrd regex validation

}

export const signup = async(req,res) => {

    try{

        const {fullName, email, password, mobile, role} = req.body;

        const user = await User.findOne({email});

        if(user)
            res.status(400).json({message: "User already exists!"});

        await validateUserCreds();

        const hashedPassword = await bcrypt.hash(password, 10);

        user = await User.create({
            fullName,
            email,
            password : hashedPassword,
            mobile,
            role
        })

        const token = await generateToken(user._id);

        res.cookie("token", token, {
            secure : false,
            sameSite : "strict",
            maxAge : 7*24*60*60*1000,
            httpOnly : true,
        })

        return res.status(201).json({user});

    } catch(err){
        return res.status(500).json({message:err});
    }
    
    



}

export const signin = async(req,res) => {

    try{

        const {email, password} = req.body;

        const user = await User.findOne({email});

        if(!user)
            return res.status(400).json({message: "Invalid email OR User does not exist!"});

        const passwordMatch = await bcrypt.compare(password, user.password);

        if(!passwordMatch)
            return res.status(400).json({message: "Invalid Password!"});

        const token = await generateToken(user._id);

        res.cookie("token", token, {
            secure : false,
            sameSite : "strict",
            maxAge : 7*24*60*60*1000,
            httpOnly : true,
        })

        return res.status(201).json({user});

    } catch(err){
        return res.status(500).json({message:err});
    }
}

export const signout = async(req, res) => {
    try{
        res.clearCookie("token");
        return res.status(201).json({message: "Logout Succesful"});
    } catch(err){
        return res.status(500).json({message: "Logout failed : "+err});

    }
}