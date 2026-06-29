const User = require('../models/user')

async function handleUserSignup(req, res){
    const {name, email, password} = req.body;
    await User.create({
        name, email, password,
    });
    return res.status(201).json({
    message: "User Registered Successfully"
    });
}

async function handleUserLogin(req, res){
    const {email, password} = req.body;
    const user = await User.findOne({email, password});
        if (!user) {
        return res.status(401).json({
            message: "Invalid Email or Password"
        });}
    return res.status(200).json({
        message: "Login Successful",
        user,
    });
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
}