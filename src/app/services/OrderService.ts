import axios from "axios";
import { serverApi } from "../../lib/config";
import { Order, OrderDetailsInput, OrderInput, OrderInquiry, OrderUpdateInput } from "../../lib/types/order";
import { CartItem } from "../../lib/types/search";

class OrderService {
      private readonly path: string;

  constructor() {
    this.path = serverApi;
 }

 public async createOrder(
    input: CartItem[],
    details: OrderDetailsInput
 ): Promise<Order> {
    try {
      const orderInput: OrderInput = {
        items: input.map((cartItem: CartItem) => ({
          itemQuantity: cartItem.quantity,
          productId: cartItem._id,
        })),
        deliveryDate: details.deliveryDate,
      };
      if (details.giftMessage) orderInput.giftMessage = details.giftMessage;

    const url = `${this.path}/order/create`;
    const result = await axios.post(url, orderInput, {
        withCredentials: true
    });

    return result.data;
    } catch (err) {
        console.error("Error creating order:", err);
      throw err;
    }
}

 public async getMyOrders(input: OrderInquiry): Promise<Order[]> {
    try {
        // axios.defaults.withCredentials = true;
        const url = `${this.path}/order/all`;
        const query = `?page=${input.page}&limit=${input.limit}&orderStatus=${input.orderStatus}`;
        const result = await axios.get(url + query, {
            withCredentials: true
        });

        return result.data;
    } catch (err) {
        console.error("Error getting my orders:", err);
      throw err;
    }
}

 public async updateOrder(input: OrderUpdateInput): Promise<Order[]> {
    try {
        const url = `${this.path}/order/update`;
        const result = await axios.post(url, input, {
            withCredentials: true
        });

        return result.data;
    } catch (err) {
        console.error("Error updating order:", err);
      throw err;
    }
}
}

 
export default OrderService;