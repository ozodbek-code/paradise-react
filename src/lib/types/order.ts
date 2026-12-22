import { OrderStatus } from "../enums/order.enum";
import { Product } from "./product";


/** Prices are not sent: the backend reads them from the database */
export interface OrderItemInput {
    itemQuantity: number;
    productId: string;
}

export interface OrderInput {
    items: OrderItemInput[];
    /** Calendar day as "YYYY-MM-DD", from today to MAX_DELIVERY_DAYS ahead */
    deliveryDate: string;
    giftMessage?: string;
}

export interface OrderDetailsInput {
    deliveryDate: string;
    giftMessage?: string;
}

export interface OrderItem {
    _id: string;
    itemQuantity: number;
    itemPrice: number;
    orderId: string;
    productId: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Order {
    productData: Product[];
    _id: string;
    orderTotal: number;
    orderDelivery: number;
    orderStatus: OrderStatus;
    memberId: string;
    /** Missing on orders placed before delivery dates existed */
    deliveryDate?: string;
    giftMessage?: string;
    createdAt: Date;
    updatedAt: Date;
    /** from aggregation */
    orderItems: OrderItem[];
}


export interface OrderInquiry {
    page: number;
    limit: number;
    orderStatus: OrderStatus;
}

export interface OrderUpdateInput {
    orderId: string;
    orderStatus: OrderStatus;
}