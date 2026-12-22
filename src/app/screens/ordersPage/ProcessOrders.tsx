import React from "react";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import { formatDate } from "../../../lib/date";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveProcessOrders } from "./selector";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import OrderExtras from "./OrderExtras";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { Messages, serverApi } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobals";
import { T } from "../../../lib/types/common";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

/** REDUX SELECTOR **/
const processOrdersRetriever = createSelector(
   retrieveProcessOrders,
   (processOrders) => ({ processOrders })
);
interface ProcessOrdersProps {
  setValue: (input: string) => void;
}

export default function ProcessOrders(props: ProcessOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { processOrders } = useSelector(processOrdersRetriever);
  const { t, i18n } = useTranslation();

  /** Handlers */
   const finishOrderHandler = async (e: T) => {
        try {
            if(!authMember) throw new Error(Messages.error2);
            const orderId = e.currentTarget.value;
            const input: OrderUpdateInput = {
                orderId: orderId,
                orderStatus: OrderStatus.FINISH
            };

            const confirmation = window.confirm(
                t("orders.confirmReceived")
            );
            if (confirmation) {
                const order = new OrderService();
                await order.updateOrder(input);
                setValue("3");
                setOrderBuilder(new Date());
                
            }
    }catch (err) {
        console.log(err);
        sweetErrorHandling(err);
    }
}

    return (
        <TabPanel value={"2"}>
            <Stack>
                 {processOrders?.map((order: Order) => {
                    return (
                        <Box key={order._id} className={"order-main-box"}>
                            <Box className={"order-box-scroll"}>
                                {order?.orderItems.map((item: OrderItem) => {
                                    const product: Product = order.productData.filter(
                                        (ele: Product) => item.productId === ele._id
                                    )[0];
                                    if (!product) return null;
                                    const imagePath = `${serverApi}/${product.productImages[0]}`;
                                    return (
                                        <Box key={item._id} className={"orders-name-price"}>
                                            <img
                                                src={imagePath}
                                                className={"order-product-img"}
                                                alt={product.productName}
                                            />
                                            <p className={"title-product"}>{product.productName}</p>
                                            <Box className={"price-box"}>
                                                <p>${item.itemPrice}</p>
                                                <img src={"/icons/close.svg"} alt="x" />
                                                <p>{item.itemQuantity}</p>
                                                <img src={"/icons/pause.svg"} alt="=" />
                                                <p style={{ marginLeft: "15px" }}>
                                                    ${item.itemPrice * item.itemQuantity}
                                                </p>
                                            </Box>
                                        </Box>
                                    );
                                })}
                            </Box>

                            <OrderExtras order={order} />

                            <Box className={"total-price-box"}>
                                <Box className={"box-total"}>
                                    <p>{t("orders.productPrice")}</p>
                                    <p>${order.orderTotal - order.orderDelivery}</p>
                                    <img src={"/icons/plus.svg"} alt="+" style={{ marginLeft: "20px" }} />
                                    <p>{t("orders.deliveryCost")}</p>
                                    <p>${order.orderDelivery}</p>
                                    <img
                                        src={"/icons/pause.svg"} alt="="
                                        style={{ marginLeft: "20px" }}
                                    />
                                    <p>{t("orders.total")}</p>
                                    <p>${order.orderTotal}</p>
                                </Box>
                                <p className={"data-compl"}>
                                    {formatDate(order.updatedAt, i18n.language, { dateStyle: "medium", timeStyle: "short" })}
                                </p>
                                <Button
                                value={order._id}
                                variant="contained"
                                className={"verify-button"}
                                onClick={finishOrderHandler}>
                                    {t("orders.received")}
                                </Button>
                            </Box>
                        </Box>
                    );
                })}

                {(!processOrders || processOrders.length === 0) && (
                    <Box className="no-data">{t("orders.emptyProcess")}</Box>
                )}
            </Stack>
        </TabPanel>
    );
}