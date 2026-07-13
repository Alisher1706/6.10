import Joi from "joi";
export const createProductSchema = Joi.object({
    title: Joi.string().min(2).max(100).required(),
    description: Joi.string().optional().allow(""),
    quantity: Joi.number().integer().positive().required(),
    price: Joi.string().required(),
    categoryId: Joi.number().integer().positive().required(),
    extra: Joi.object().optional()
});
export const updateProductSchema = Joi.object({
    title: Joi.string().min(2).max(100).optional(),
    description: Joi.string().optional().allow(""),
    quantity: Joi.number().integer().positive().optional(),
    price: Joi.string().optional(),
    categoryId: Joi.number().integer().positive().optional(),
    extra: Joi.object().optional()
});
export const productIdParamSchema = Joi.object({
    id: Joi.number().integer().positive().required()
        .messages({
        "any.required": "Product ID is required",
        "number.base": "Product ID must be a number",
        "number.integer": "Product ID must be an integer",
        "number.positive": "Product ID must be positive"
    })
});
//# sourceMappingURL=product.validator.js.map