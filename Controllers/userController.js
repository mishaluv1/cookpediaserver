const users=require('../Models/userModel')
const bcrpyt=require('bcrypt')
const jwt = require('jsonwebtoken');

exports.addUserController=async(req,res)=>{
    console.log("inside addusercontroller");
    const {username,email,password}=req.body

    try{
        const existingUser=await users.findOne({email})
        if (existingUser) {
            res.status(406).json("user alredy exist,please login")
            
        }
        else{
            const encryptedPassword=await bcrpyt.hash(password,10)
            const newUser=new users({username,email,password:encryptedPassword})
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (err) {
        console.log("Error in UserController:", err);
        res.status(500).json(err);
    }
}

exports.loginController = async (req, res) => {
    console.log("inside loginController");
    const { email, password } = req.body;

    try {
        const existingUser = await users.findOne({ email });
        if (existingUser) {
            console.log("User found, comparing passwords...");
            const isMatch = await bcrpyt.compare(password, existingUser.password);
            if (isMatch) {
                console.log("Password match, signing token...");
                const token = jwt.sign({ userId: existingUser._id }, process.env.JWTPASSWORD || 'supersecretkey', { expiresIn: '1d' });
                res.status(200).json({ user: existingUser, token });
            } else {
                console.log("Password mismatch");
                res.status(404).json("Incorrect Password");
            }
        } else {
            console.log("User not found");
            res.status(404).json("Invalid Email / User not found");
        }
    } catch (err) {
        console.log("Login Error:", err);
        res.status(500).json(err);
    }
}

// get all users (admin)
exports.getAllUsersController = async (req, res) => {
    console.log("inside getAllUsersController");
    try {
        const allUsers = await users.find({ role: 'User' });
        res.status(200).json(allUsers);
    } catch (err) {
        res.status(401).json(err);
    }
}

// update user status (admin)
exports.updateUserStatusController = async (req, res) => {
    console.log("inside updateUserStatusController");
    const { id } = req.params;
    const { status } = req.query;
    try {
        const updatedUser = await users.findByIdAndUpdate(id, { status }, { new: true });
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(401).json(err);
    }
}