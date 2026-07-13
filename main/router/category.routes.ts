import {Router, type RequestHandler} from "express"
import { addCategory, deleteCategory, getAllCategory, getOneCategory, updateCategory } from "../controller/category.ctr.js"
import verifyToken from "../middleware/auth.middleware.js"
import isAdmin from "../middleware/admin.middleware.js"
import upload from "../utils/multer.js"
import { validateCategoryIdParam, validateCreateCategory, validateUpdateCategory } from "../middleware/category.middleware.js"

const categoryRouter = Router()
categoryRouter.get("/get_all_category",verifyToken, getAllCategory as RequestHandler)
categoryRouter.get("/get_one_category/:id",verifyToken,validateCategoryIdParam, getOneCategory as RequestHandler)
categoryRouter.post("/add_category",verifyToken,isAdmin,upload.single("category_img"),validateCreateCategory, addCategory as RequestHandler)
categoryRouter.put("/update_category/:id",verifyToken,isAdmin,upload.single("category_img"),validateCategoryIdParam,validateUpdateCategory, updateCategory as RequestHandler)
categoryRouter.delete("/delete_category/:id",verifyToken,isAdmin,validateCategoryIdParam, deleteCategory as RequestHandler)

export default categoryRouter