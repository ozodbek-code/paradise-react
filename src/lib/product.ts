import i18n from "../i18n";
import { ProductCollection } from "./enums/product.enam";
import { Product } from "./types/product";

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
