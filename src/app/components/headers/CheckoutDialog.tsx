import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { CartItem } from "../../../lib/types/search";
import { GIFT_MESSAGE_MAX } from "../../../lib/data/shop";
import { CheckoutErrors, getDeliveryRange, validateCheckout } from "../../../lib/checkout";
import { formatDate } from "../../../lib/date";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import OrderService from "../../services/OrderService";

interface CheckoutDialogProps {
  open: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  shippingCost: number;
  totalPrice: string;
  /** called after the order is saved */
  onPlaced: () => void;
}

/** What the member typed stays here when the dialog closes, until an order is placed */
export default function CheckoutDialog(props: CheckoutDialogProps) {
  const { open, onClose, cartItems, shippingCost, totalPrice, onPlaced } = props;
  const { t, i18n } = useTranslation();
  const [deliveryDate, setDeliveryDate] = useState<string>(
    () => getDeliveryRange().defaultValue
  );
  const [giftMessage, setGiftMessage] = useState<string>("");
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitting, setSubmitting] = useState<boolean>(false);

  const range = getDeliveryRange();
  const formatDay = (value: string) =>
    formatDate(value, i18n.language, { day: "numeric", month: "long" });

  // the page may stay open past midnight: keep the date inside the allowed days
  useEffect(() => {
    if (!open) return;
    const current = getDeliveryRange();
    if (!deliveryDate || deliveryDate < current.min || deliveryDate > current.max) {
      setDeliveryDate(current.defaultValue);
    }
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const placeOrderHandler = async () => {
    const found = validateCheckout(deliveryDate, giftMessage);
    setErrors(found);
    if (found.deliveryDate || found.giftMessage) return;

    try {
      setSubmitting(true);
      const order = new OrderService();
      await order.createOrder(cartItems, {
        deliveryDate,
        giftMessage: giftMessage.trim() || undefined,
      });
      setGiftMessage("");
      setDeliveryDate(getDeliveryRange().defaultValue);
      onClose();
      onPlaced();
    } catch (err) {
      console.log(err);
      // the alert would open under the dialog, so close it first; the basket stays as it is
      onClose();
      sweetErrorHandling(err).then();
    } finally {
      setSubmitting(false);
    }
  };

  const dateHelp = errors.deliveryDate
    ? t(errors.deliveryDate, { from: formatDay(range.min), to: formatDay(range.max) })
    : t("checkout.dateHint", { from: formatDay(range.min), to: formatDay(range.max) });

  const giftHelp = errors.giftMessage
    ? t(errors.giftMessage, { max: GIFT_MESSAGE_MAX })
    : t("checkout.charCount", { used: giftMessage.length, max: GIFT_MESSAGE_MAX });

  return (
    <Dialog
      open={open}
      onClose={submitting ? undefined : onClose}
      aria-labelledby="checkout-title"
      fullWidth
      maxWidth="xs"
      className="checkout-dialog"
    >
      <DialogTitle id="checkout-title">{t("checkout.title")}</DialogTitle>
      <DialogContent>
        <Stack className="checkout-form">
          <TextField
            type="date"
            label={t("checkout.deliveryDate")}
            value={deliveryDate}
            onChange={(e) => setDeliveryDate(e.target.value)}
            required
            fullWidth
            InputLabelProps={{ shrink: true }}
            inputProps={{ min: range.min, max: range.max }}
            error={Boolean(errors.deliveryDate)}
            helperText={dateHelp}
          />
          <TextField
            label={t("checkout.giftMessage")}
            placeholder={t("checkout.giftPlaceholder")}
            value={giftMessage}
            onChange={(e) => setGiftMessage(e.target.value)}
            multiline
            minRows={3}
            fullWidth
            inputProps={{ maxLength: GIFT_MESSAGE_MAX }}
            error={Boolean(errors.giftMessage)}
            helperText={giftHelp}
          />

          <Box className="checkout-summary">
            <h3>{t("checkout.items")}</h3>
            <ul>
              {cartItems.map((item) => (
                <li key={item._id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>${item.price * item.quantity}</span>
                </li>
              ))}
            </ul>
            <p>
              <span>{t("orders.deliveryCost")}</span>
              <span>{shippingCost ? `$${shippingCost}` : t("checkout.free")}</span>
            </p>
            <p className="checkout-total">
              <span>{t("orders.total")}</span>
              <span>${totalPrice}</span>
            </p>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions className="checkout-actions">
        <Button onClick={onClose} disabled={submitting}>
          {t("checkout.close")}
        </Button>
        <Button variant="contained" onClick={placeOrderHandler} disabled={submitting}>
          {submitting ? t("checkout.placing") : t("checkout.placeOrder")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
