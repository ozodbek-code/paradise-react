import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Order } from "../../../lib/types/order";
import { formatDate } from "../../../lib/date";

/** Delivery date and gift message of one order; nothing for older orders without them */
export default function OrderExtras({ order }: { order: Order }) {
  const { t, i18n } = useTranslation();
  const deliveryDate = order.deliveryDate ? formatDate(order.deliveryDate, i18n.language) : "";
  if (!deliveryDate && !order.giftMessage) return null;

  return (
    <Box className="order-extras">
      {deliveryDate && (
        <p>
          <span className="order-extras-label">{t("orders.deliveryDate")}</span>
          <span>{deliveryDate}</span>
        </p>
      )}
      {order.giftMessage && (
        <p>
          <span className="order-extras-label">{t("orders.giftMessage")}</span>
          <span className="gift-message">{order.giftMessage}</span>
        </p>
      )}
    </Box>
  );
}
