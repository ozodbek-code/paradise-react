import i18n from "../i18n";
import { ProductCollection } from "./enums/product.enam";
import { Product } from "./types/product";
import { CartItem } from "./types/search";
import { LOW_STOCK_LIMIT } from "./data/shop";

/** labelKey is a translation key: render it with t() */
export const collections = [
  { value: ProductCollection.BOUQUET, labelKey: "collections.BOUQUET", img: "/img/bouquet.svg" },
  { value: ProductCollection.FLOWER, labelKey: "collections.FLOWER", img: "/img/flower.svg" },
  { value: ProductCollection.PLANT, labelKey: "collections.PLANT", img: "/img/plant.svg" },
  { value: ProductCollection.GIFT, labelKey: "collections.GIFT", img: "/img/gift.svg" },
  { value: ProductCollection.OTHER, labelKey: "collections.OTHER", img: "/img/other.svg" },
];

/** Bouquets are sold by stem count, everything else by size */
export const getProductSize = (product: Product): string => {
  if (product.productCollection === ProductCollection.BOUQUET) {
    return i18n.t("product.stem", { count: product.productStemCount });
  }
  return i18n.t(`sizes.${product.productSize}`, {
    defaultValue: product.productSize,
  });
};

export type StockStatus = "soldOut" | "low" | null;

/** "soldOut" at 0, "low" from 1 to LOW_STOCK_LIMIT, otherwise null */
export const getStockStatus = (leftCount: number | undefined): StockStatus => {
  if (leftCount === undefined || leftCount === null) return null;
  if (leftCount <= 0) return "soldOut";
  if (leftCount <= LOW_STOCK_LIMIT) return "low";
  return null;
};

export const isSoldOut = (product: Product): boolean =>
  getStockStatus(product.productLeftCount) === "soldOut";

/** True when the basket already holds every item left in stock */
export const isAtStockLimit = (item: CartItem): boolean =>
  item.leftCount !== undefined && item.quantity >= item.leftCount;

export const toCartItem = (product: Product): CartItem => ({
  _id: product._id,
  quantity: 1,
  name: product.productName,
  price: product.productPrice,
  image: product.productImages[0],
  leftCount: product.productLeftCount,
});

export interface PriceRange {
  minPrice?: number;
  maxPrice?: number;
}

export const PRICE_PRESETS: { id: string; range: PriceRange }[] = [
  { id: "under25", range: { maxPrice: 25 } },
  { id: "25to50", range: { minPrice: 25, maxPrice: 50 } },
  { id: "50to100", range: { minPrice: 50, maxPrice: 100 } },
  { id: "over100", range: { minPrice: 100 } },
];

/** A price of 0 or more, or undefined for empty or invalid text (same rule as the backend) */
export const parsePrice = (value: string | null | undefined): number | undefined => {
  if (value === null || value === undefined || value.trim() === "") return undefined;
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : undefined;
};

export const isSamePriceRange = (a: PriceRange, b: PriceRange): boolean =>
  a.minPrice === b.minPrice && a.maxPrice === b.maxPrice;
