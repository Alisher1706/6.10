import {Router, type RequestHandler} from "express"
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/product.ctr.js"
import verifyToken from "../middleware/auth.middleware.js"
import isAdmin from "../middleware/admin.middleware.js"
import upload from "../utils/multer.js"
import { validateCreateProduct, validateProductIdParam, validateUpdateProduct } from "../middleware/product.middleware.js"

const productRouter = Router()
productRouter.get("/get_all_products",verifyToken, getAllProducts as RequestHandler)
productRouter.get("/get_one_product/:id",verifyToken,validateProductIdParam, getOneProduct as RequestHandler)
productRouter.post("/add_product",verifyToken,isAdmin,upload.array("product_img",4),validateCreateProduct, addProduct as RequestHandler)
productRouter.put("/update_product/:id",verifyToken,isAdmin,upload.array("product_img",4),validateProductIdParam,validateUpdateProduct, updateProduct as RequestHandler)
productRouter.delete("/delete_product/:id",verifyToken,isAdmin,validateProductIdParam, deleteProduct as RequestHandler)

export default productRouter