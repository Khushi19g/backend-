import multer from "multer";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {//cb is callback function,file is the work of middleware and req is the request object
        cb(null, "./public/temp");
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
});

export const upload = multer({
    storage,
});



