import { Router, type RequestHandler } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import { addSavedProduct, getSavedProducts, removeSavedProduct } from "../controller/saved.ctr.js";

const savedRouter = Router();

savedRouter.get("/get_saved_products", verifyToken, getSavedProducts as RequestHandler);
savedRouter.post("/add_saved_products", verifyToken, addSavedProduct as RequestHandler);
savedRouter.delete("/remove_saved_product/:productId", verifyToken, removeSavedProduct as RequestHandler);

export default savedRouter;
