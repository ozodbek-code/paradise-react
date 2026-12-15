import { ProductCollection } from "./enums/product.enam";
import { Product } from "./types/product";

export const collections = [
  { value: ProductCollection.BOUQUET, label: "Bouquets", img: "/img/bouquet.svg" },
  { value: ProductCollection.FLOWER, label: "Flowers", img: "/img/flower.svg" },
  { value: ProductCollection.PLANT, label: "Plants", img: "/img/plant.svg" },
  { value: ProductCollection.GIFT, label: "Gifts", img: "/img/gift.svg" },
  { value: ProductCollection.OTHER, label: "Other", img: "/img/other.svg" },
];

/** Bouquets are sold by stem count, everything else by size */
export const getProductSize = (product: Product): string => {
  if (product.productCollection === ProductCollection.BOUQUET) {
    return product.productStemCount === 1
      ? "1 stem"
      : `${product.productStemCount} stems`;
  }
  const size = product.productSize.toLowerCase();
  return size.charAt(0).toUpperCase() + size.slice(1);
};
