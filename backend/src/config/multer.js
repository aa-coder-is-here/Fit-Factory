import multer from "multer"
import path from "path"

const storage = multer.diskStorage({});

const fileFilter = function(req,file,cb) {
  const extName = path.extname(file.originalname);

  if(extName !== ".jpg" && extName !== ".png" && extName !== ".webp" && extName !== ".jpeg"){
    cb(new Error("Only image file is allowed"), false);
  }
  cb(null, true);
}

const upload = multer({ storage , fileFilter });

export default upload