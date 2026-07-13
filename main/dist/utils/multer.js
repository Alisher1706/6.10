import multer from "multer";
import path from "path";
import fs from "fs";
const uploadPath = "upload/images";
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const uniqueName = file.fieldname + "_" + Date.now();
        return cb(null, `${uniqueName}${ext}`);
    }
});
const upload = multer({ storage });
export default upload;
//# sourceMappingURL=multer.js.map