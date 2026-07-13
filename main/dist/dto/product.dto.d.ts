export interface CreateProductDto {
    title: string;
    description?: string;
    quantity: number;
    price: string;
    categoryId?: number;
    extra?: Record<string, any>;
    adminId?: number;
}
export interface UpdateProductDto {
    id?: number;
    title?: string;
    description?: string;
    price?: string;
    quantity?: number;
    categoryId?: number;
    extra?: Record<string, any>;
    adminId?: number;
}
//# sourceMappingURL=product.dto.d.ts.map