import { User } from "./user.model.js";
import { Order } from "./order.model.js";
import { OrderItem } from "./orderItem.model.js";
import { Product } from "./product.model.js";
import { SavedProduct } from "./savedProduct.model.js";
import Category from "./category.model.js";
// User ↔ Order
User.hasMany(Order, { foreignKey: "userId" });
Order.belongsTo(User, { foreignKey: "userId" });
// Order ↔ OrderItem
Order.hasMany(OrderItem, { foreignKey: "orderId", as: "orderItems" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });
// Product ↔ OrderItem
Product.hasMany(OrderItem, { foreignKey: "productId" });
OrderItem.belongsTo(Product, { foreignKey: "productId", as: "product" });
// User ↔ SavedProduct
User.hasMany(SavedProduct, { foreignKey: "userId" });
SavedProduct.belongsTo(User, { foreignKey: "userId" });
// Product ↔ SavedProduct
Product.hasMany(SavedProduct, { foreignKey: "productId" });
SavedProduct.belongsTo(Product, { foreignKey: "productId" });
// Product ↔ Category
Category.hasMany(Product, { foreignKey: "categoryId", as: "products" });
Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
//# sourceMappingURL=association.js.map