import { Router } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import { getOrderById, getOrders } from "../controller/order.ctr.js";
import { validateOrderIdParam } from "../middleware/order.middleware.js";
const orderRouter = Router();
orderRouter.get("/my_orders", verifyToken, getOrders);
orderRouter.get("/my_orders/:id", verifyToken, validateOrderIdParam, getOrderById);
export default orderRouter;
//# sourceMappingURL=order.routes.js.map