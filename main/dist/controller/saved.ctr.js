import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { SavedProduct } from "../model/savedProduct.model.js";
import { Product } from "../model/product.model.js";
// Get saved products
const getSavedProducts = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId)
            throw CustomErrorHandler.UnAuthorized("Not logged in");
        const saved = await SavedProduct.findAll({
            where: { userId },
            include: [{ model: Product, attributes: ["id", "title", "price", "categoryId", "description"] }],
        });
        const products = saved.map(sp => {
            const plain = sp.toJSON();
            if (!plain.Product)
                return null; // Product null bo'lsa chiqarib yuboramiz
            return {
                id: plain.Product.id,
                title: plain.Product.title,
                price: plain.Product.price,
                description: plain.Product.description,
            };
        }).filter(Boolean);
        res.status(200).json(products);
    }
    catch (error) {
        next(error);
    }
};
// Add to saved
const addSavedProduct = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId)
            throw CustomErrorHandler.UnAuthorized("Not logged in");
        const { productId } = req.body;
        const exists = await SavedProduct.findOne({ where: { userId, productId } });
        if (exists)
            throw CustomErrorHandler.BadRequest("Product already saved");
        const saved = await SavedProduct.create({ userId, productId });
        res.status(201).json({ message: "Product saved successfully", saved });
    }
    catch (error) {
        next(error);
    }
};
// Remove from saved
const removeSavedProduct = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId)
            throw CustomErrorHandler.UnAuthorized("Not logged in");
        const { productId } = req.params;
        const saved = await SavedProduct.findOne({ where: { userId, productId: Number(productId) } });
        if (!saved)
            throw CustomErrorHandler.NotFound("Saved product not found");
        await saved.destroy();
        res.status(200).json({ message: "Product removed from saved" });
    }
    catch (error) {
        next(error);
    }
};
export { getSavedProducts, addSavedProduct, removeSavedProduct };
//# sourceMappingURL=saved.ctr.js.map