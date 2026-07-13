import Joi from "joi";
export const orderIdParamSchema = Joi.object({
    id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
        "any.required": "Order ID majburiy",
        "number.base": "Order ID raqam bo‘lishi kerak",
        "number.integer": "Order ID butun son bo‘lishi kerak",
        "number.positive": "Order ID musbat bo‘lishi kerak",
    }),
});
//# sourceMappingURL=order.validator.js.map