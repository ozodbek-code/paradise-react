import { useState, SyntheticEvent, useEffect } from "react";
import { Container, Stack, Box } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import PausedOrders from "./PausedOrders"; 
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setPausedOrders, setProcessOrders, setFinishedOrders} from "./slice";
import { Order, OrderInquiry } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { useGlobals } from "../../hooks/useGlobals";
import { Redirect } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../../css/order.css";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enam";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
   setPausedOrders: (data: Order[]) => dispatch(setPausedOrders(data)),
   setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
   setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});


export default function OrdersPage() {
    const { setPausedOrders, setProcessOrders, setFinishedOrders } = 
    actionDispatch(useDispatch());
    const { orderBuilder, authMember } = useGlobals();
    const [value, setValue] = useState("1");
    const { t } = useTranslation();
    const [orderInquiry] = useState<OrderInquiry>({
        page: 1,
        limit: 5,
        orderStatus: OrderStatus.PAUSE,
});

    useEffect(() => {
      if(!authMember) return;
      const order = new OrderService();

      order
      .getMyOrders({...orderInquiry, orderStatus: OrderStatus.PAUSE})
      .then(data => setPausedOrders(data))
      .catch(err => console.log(err));

       order
      .getMyOrders({...orderInquiry, orderStatus: OrderStatus.PROCESS})
      .then(data => setProcessOrders(data))
      .catch(err => console.log(err));

       order
      .getMyOrders({...orderInquiry, orderStatus: OrderStatus.FINISH})
      .then(data => setFinishedOrders(data))
      .catch(err => console.log(err));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [orderInquiry, orderBuilder]);

    /** Handlers */

    const handleChange = (e: SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };
    
    if(!authMember) return <Redirect to="/" />;
    return (
        <div className="order-page">
            <Container className="order-container">
                <Stack className="order-left">
                    <TabContext value={value}>
                        <Box className="order-nav-frame">
                            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                                <Tabs
                                    value={value}
                                    onChange={handleChange}
                                    aria-label={t("orders.tabsLabel")}
                                    className="table_list"
                                >
                                    <Tab label={t("orders.toPay")} value="1" />
                                    <Tab label={t("orders.onTheWay")} value="2" />
                                    <Tab label={t("orders.finished")} value="3" />
                                </Tabs>
                            </Box>
                        </Box>

                        <Stack className="order-main-content">
                            <PausedOrders setValue={setValue} />
                            <ProcessOrders setValue={setValue} />
                            <FinishedOrders />
                        </Stack>
                    </TabContext>
                </Stack>

                <Stack className="order-right">
                    <Box className="order-info-box">
                        <Box className="member-box">
                            <div className="order-user-img">
                                <img
                                    src={
                                        authMember?.memberImage 
                                        ? `${serverApi}/${authMember.memberImage}`
                                        : "/icons/default-user.svg"}
                                    className="order-user-avatar"
                                    alt={t("orders.avatarAlt")}
                                />
                                <div className="order-user-icon-box">
                                    <img
                                        src={
                                             authMember?.memberType === MemberType.SHOP 
                                             ? "/icons/shop.svg"
                                             : "/icons/user-badge.svg"
                                            }
                                        alt="" 
                                    />
                                </div>
                            </div>

                            <span className="order-user-name">{authMember?.memberNick}</span>
                            <span className="order-user-prof">{t(`memberType.${authMember.memberType}`, { defaultValue: authMember.memberType })}</span>
                        </Box>

                        <Box className="liner" />

                        <Box className="order-user-address">
                            <div style={{ display: "flex" }}>
                                <LocationOnIcon />
                            </div>
                            <div className="spec-address-txt">{authMember?.memberAddress ? authMember.memberAddress : t("orders.noAddress")}</div>
                        </Box>
                    </Box>

                    <Box className="order-info-box" sx={{ mt: "15px" }}>
                        <p className="pay-note">
                            {t("orders.payNote")}
                        </p>
                    </Box>
                </Stack>
            </Container>
        </div>
    );
}