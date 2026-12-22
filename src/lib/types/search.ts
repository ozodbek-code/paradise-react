export interface CartItem {
    _id: string;
    quantity: number;
    name: string;
    price: number;
    image: string;
    /** productLeftCount when added; missing in baskets saved before stock control */
    leftCount?: number;
}