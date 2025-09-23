import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/users");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const filename =
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname);

    if (file.fieldname === "avatar") {
      req.body.avatar = `users/${filename}`;
    }

    cb(null, filename);
  },
});

const upload = multer({ storage });

const uploadMiddleware = upload.fields([{ name: "avatar", maxCount: 1 }]);

export default uploadMiddleware;
