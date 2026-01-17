const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

//Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
}

//Register User
exports.registerUser = async (req, res) => {
    const { fullname, fullName, email, password, profileImageUrl } = req.body;
    const name = fullName || fullname;

    //Validation Check for missing fields
    if (!name || !email || !password){
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        //check if email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already in use" });
        }
       

        //Create the user
        const user = await User.create({
            fullName: name,
            email,
            password,
            profileImageUrl,
        });

        res.status(201).json({
            id: user._id,
            user,
            token: generateToken(user._id),
        });
    } catch (err) {
        res.status(500).json({ message: "Error registration user", error: err.message});
    }
};



//Login User
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    if( !email || !password ) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try{
        const user = await User.findOne({ email });
        console.log(email)
        if (!user) {
            return res.status(400).json({message: "Invalid credentials"});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

         res.status(200).json({
            id: user._id,
            user,
            token: generateToken(user._id),
        });
    }catch (err) {
        res.status(500).json({ message: "Error registration user", error: err.message});
    }

   

};

//Get User Info
exports.getUserInfo = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({message: "Error registering user", error: err.message});
    }
};

//Update User Profile
exports.updateUserProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const { fullName, profileImageUrl } = req.body;

        // Check if user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Update fields if provided
        if (fullName) {
            user.fullName = fullName;
        }
        if (profileImageUrl) {
            user.profileImageUrl = profileImageUrl;
        }

        // Save the updated user
        await user.save();

        // Return updated user without password
        const updatedUser = await User.findById(userId).select("-password");

        res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });
    } catch (err) {
        res.status(500).json({ message: "Error updating profile", error: err.message });
    }
};

