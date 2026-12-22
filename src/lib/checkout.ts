import { addDays, parseDateInputValue, toDateInputValue } from "./date";
import { GIFT_MESSAGE_MAX, MAX_DELIVERY_DAYS } from "./data/shop";

export interface DeliveryRange {
  /** "YYYY-MM-DD" values, ready for <input type="date" min max> */
  min: string;
  max: string;
  /** tomorrow */
  defaultValue: string;
}

export const getDeliveryRange = (now: Date = new Date()): DeliveryRange => ({
  min: toDateInputValue(addDays(now, 0)),
  max: toDateInputValue(addDays(now, MAX_DELIVERY_DAYS)),
  defaultValue: toDateInputValue(addDays(now, 1)),
});

export interface CheckoutErrors {
  /** translation keys */
  deliveryDate?: "checkout.errors.dateRequired" | "checkout.errors.dateOutOfRange";
  giftMessage?: "checkout.errors.giftTooLong";
}

/** Same rules as the backend, so most mistakes are caught before sending */
export const validateCheckout = (
  deliveryDate: string,
  giftMessage: string,
  now: Date = new Date()
): CheckoutErrors => {
  const errors: CheckoutErrors = {};
  const range = getDeliveryRange(now);

  if (!deliveryDate) {
    errors.deliveryDate = "checkout.errors.dateRequired";
  } else if (
    !parseDateInputValue(deliveryDate) ||
    // "YYYY-MM-DD" strings compare in date order
    deliveryDate < range.min ||
    deliveryDate > range.max
  ) {
    errors.deliveryDate = "checkout.errors.dateOutOfRange";
  }

  if (giftMessage.trim().length > GIFT_MESSAGE_MAX) {
    errors.giftMessage = "checkout.errors.giftTooLong";
  }
  return errors;
};
