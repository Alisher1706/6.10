import { Router, type RequestHandler } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import { getOrderById, getOrders } from "../controller/order.ctr.js";
import { validateOrderIdParam } from "../middleware/order.middleware.js";

const orderRouter = Router();

orderRouter.get("/my_orders",verifyToken , getOrders as RequestHandler);
orderRouter.get("/my_orders/:id", verifyToken,validateOrderIdParam, getOrderById as RequestHandler);

export default orderRouter;
