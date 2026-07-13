import Joi from "joi";
export const createCategorySchema = Joi.object({
    title: Joi.string().min(2).max(100).required()
        .messages({
        "string.base": "Title must be a string",
        "string.empty": "Title cannot be empty",
        "string.min": "Title must be at least 2 characters",
        "string.max": "Title cannot exceed 100 characters",
        "any.required": "Title is required"
    })
});
export const updateCategorySchema = Joi.object({
    title: Joi.string().min(2).max(100).optional()
        .messages({
        "string.base": "Title must be a string",
        "string.empty": "Title cannot be empty",
        "string.min": "Title must be at least 2 characters",
        "string.max": "Title cannot exceed 100 characters",
    })
});
export const categoryIdParamSchema = Joi.object({
    id: Joi.number().integer().positive().required()
        .messages({
        "any.required": "Category ID is required",
        "number.base": "Category ID must be a number",
        "number.integer": "Category ID must be an integer",
        "number.positive": "Category ID must be positive",
    })
});
//# sourceMappingURL=category.validator.js.map