/** PLACEHOLDERS: replace these with your real shop details */
export const shopInfo = {
  address: "Seoul, South Korea",
  phone: "+82 00 0000 0000",
  email: "hello@example.com",
  mapQuery: "Seoul, South Korea",
};

/** Must match the delivery rule in backend Order.service.ts */
export const DELIVERY_COST = 5;
export const FREE_DELIVERY_FROM = 100;

/** Must match the checks in backend Order.service.ts */
export const MAX_DELIVERY_DAYS = 30;
export const GIFT_MESSAGE_MAX = 150;

/** Products with this many left or fewer show "Only N left" */
export const LOW_STOCK_LIMIT = 5;
