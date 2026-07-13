import { Router } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import { addSavedProduct, getSavedProducts, removeSavedProduct } from "../controller/saved.ctr.js";
const savedRouter = Router();
savedRouter.get("/get_saved_products", verifyToken, getSavedProducts);
savedRouter.post("/add_saved_products", verifyToken, addSavedProduct);
savedRouter.delete("/remove_saved_product/:productId", verifyToken, removeSavedProduct);
export default savedRouter;
//# sourceMappingURL=saved.routes.js.map