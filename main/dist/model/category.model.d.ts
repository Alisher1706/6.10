import { Model } from "sequelize";
declare class Category extends Model {
    id: number;
    title: string;
    description?: string;
    image_url?: string;
}
export default Category;
//# sourceMappingURL=category.model.d.ts.map