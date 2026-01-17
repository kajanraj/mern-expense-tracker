const express = require("express");
//const { registerUser } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const{
    registerUser,
    loginUser,
    getUserInfo,
    updateUserProfile,
} = require("../controllers/authController");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getUser", protect, getUserInfo);
router.put("/profile/update", protect, updateUserProfile);

router.post("/upload-image", protect, upload.single("image"), (req, res) => {
    console.log('Upload endpoint hit');
    console.log('File received:', req.file);
    
    if (!req.file){
        console.log('Error: No file in request');
        return res.status(400).json({ message: "No file uploaded" });
    }
    
    try {
        const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
        console.log('Image URL generated:', imageUrl);
        res.status(200).json({ imageUrl });
    } catch (error) {
        console.error('Error generating image URL:', error);
        res.status(500).json({ message: "Error processing upload", error: error.message });
    }
});

module.exports = router;