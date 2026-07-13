export interface OrderItemDto {
    id: number;
    title: string;
    price: number;
    quantity: number;
}
export interface OrderDto {
    id: number;
    totalPrice: number;
    status: "pending" | "delivered";
    items: OrderItemDto[];
}
//# sourceMappingURL=order.dto.d.ts.map