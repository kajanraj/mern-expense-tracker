const multer = require('multer');

//Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        console.log('Multer destination called for file:', file.originalname);
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const filename = `${Date.now()}-${file.originalname}`;
        console.log('Multer filename:', filename);
        cb(null, filename);
    },
});

//File filter
const fileFilter = (req, file, cb) => {
    console.log('Multer fileFilter called for:', file.originalname, 'mimetype:', file.mimetype);
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)){
        console.log('File type accepted');
        cb(null, true);
    } else {
        console.log('File type rejected:', file.mimetype);
        cb(new Error(`Only image files are allowed. Received: ${file.mimetype}`), false);
    }
};

const upload = multer({ 
    storage, 
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

module.exports = upload;