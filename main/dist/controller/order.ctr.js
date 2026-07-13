import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { Order } from "../model/order.model.js";
import { Product } from "../model/product.model.js";
import { OrderItem } from "../model/orderItem.model.js";
// Get my orders
const getOrders = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId)
            throw CustomErrorHandler.UnAuthorized("Not logged in");
        const orders = await Order.findAll({
            where: { userId },
            include: [
                {
                    model: OrderItem,
                    as: "orderItems",
                    include: [
                        {
                            model: Product,
                            as: "product",
                            attributes: ["id", "title", "price"],
                        },
                    ],
                },
            ],
        });
        const result = orders.map(order => {
            const plainOrder = order.toJSON();
            return {
                id: plainOrder.id,
                totalPrice: plainOrder.totalPrice,
                status: plainOrder.status,
                items: (plainOrder.orderItems ?? []).map(oi => ({
                    id: oi.product.id,
                    title: oi.product.title,
                    price: oi.product.price,
                    quantity: oi.quantity,
                })),
            };
        });
        res.status(200).json(result);
    }
    catch (error) {
        next(error);
    }
};
// Get single order
const getOrderById = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        const { id } = req.params;
        if (!userId)
            throw CustomErrorHandler.UnAuthorized("Not logged in");
        const order = await Order.findOne({
            where: { id: Number(id), userId },
            include: [
                {
                    model: OrderItem,
                    as: "orderItems",
                    include: [
                        {
                            model: Product,
                            as: "product",
                            attributes: ["id", "title", "price"],
                        },
                    ],
                },
            ],
        });
        if (!order)
            throw CustomErrorHandler.NotFound("Order not found");
        const plainOrder = order.toJSON();
        const result = {
            id: plainOrder.id,
            totalPrice: plainOrder.totalPrice,
            status: plainOrder.status,
            items: (plainOrder.orderItems ?? []).map(oi => ({
                id: oi.product.id,
                title: oi.product.title,
                price: oi.product.price,
                quantity: oi.quantity,
            })),
        };
        res.status(200).json(result);
    }
    catch (error) {
        next(error);
    }
};
export { getOrders, getOrderById };
//# sourceMappingURL=order.ctr.js.map