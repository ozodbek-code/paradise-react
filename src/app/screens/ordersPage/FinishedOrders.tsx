import { Box, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveFinishedOrders } from "./selector";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import OrderExtras from "./OrderExtras";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

/** REDUX SELECTOR **/
const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders })
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);
  const { t } = useTranslation();

  return (
    <TabPanel value="3">
      <Stack>
        {finishedOrders?.map((order: Order) => (
          <Box key={order._id} className="order-main-box">
            <Box className="order-box-scroll">
              {order.orderItems.map((item: OrderItem) => {
                const product = order.productData.filter(
                  (ele: Product) => item.productId === ele._id
                )[0];
                if (!product) return null;

                return (
                  <Box key={item._id} className="orders-name-price">
                    <img
                      src={`${serverApi}/${product.productImages?.[0] ?? ""}`}
                      className="order-product-img"
                      alt={product.productName}
                    />
                    <p className="title-product">{product.productName}</p>
                    <Box className="price-box">
                      <p>${item.itemPrice}</p>
                      <img src="/icons/close.svg" alt="x" />
                      <p>{item.itemQuantity}</p>
                      <img src="/icons/pause.svg" alt="=" />
                      <p style={{ marginLeft: "15px" }}>
                        ${item.itemPrice * item.itemQuantity}
                      </p>
                    </Box>
                  </Box>
                );
              })}
            </Box>

            <OrderExtras order={order} />

            <Box className="total-price-box">
              <Box className="box-total">
                <p>{t("orders.productPrice")}</p>
                <p>${order.orderTotal - order.orderDelivery}</p>
                <img src="/icons/plus.svg" style={{ marginLeft: "20px" }} alt="+" />
                <p>{t("orders.deliveryCost")}</p>
                <p>${order.orderDelivery}</p>
                <img src="/icons/pause.svg" style={{ marginLeft: "20px" }} alt="=" />
                <p>{t("orders.total")}</p>
                <p>${order.orderTotal}</p>
              </Box>
            </Box>
          </Box>
        ))}

        {(!finishedOrders || finishedOrders.length === 0) && (
          <Box className="no-data">{t("orders.emptyFinished")}</Box>
        )}
      </Stack>
    </TabPanel>
  );
}