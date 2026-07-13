import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./router/auth.routes.js";
import productRouter from "./router/product.routes.js";
import categoryRouter from "./router/category.routes.js";
import cookieParser from "cookie-parser";
import orderRouter from "./router/order.routes.js";
import savedRouter from "./router/saved.routes.js";
import profileRouter from "./router/profile.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
app.use("/images", express.static("upload/images"));
//router
app.use(cookieParser());
app.use(authRouter);
app.use(categoryRouter);
app.use(productRouter);
app.use(orderRouter);
app.use(savedRouter);
app.use(profileRouter);
app.use(errorMiddleware);
app.listen(process.env.PORT, () => {
    console.log(`Server is running at ${process.env.PORT}`);
});
//# sourceMappingURL=main.js.map