import i18n from "../i18n";
import { getProductSize } from "./product";
import { ProductCollection, ProductSize } from "./enums/product.enam";
import { Product } from "./types/product";

const bouquet = (stems: number) =>
  ({
    productCollection: ProductCollection.BOUQUET,
    productStemCount: stems,
    productSize: ProductSize.NORMAL,
  } as unknown as Product);

const plant = (size: ProductSize) =>
  ({ productCollection: ProductCollection.PLANT, productSize: size } as unknown as Product);

afterAll(() => i18n.changeLanguage("en"));

test("English stem counts", async () => {
  await i18n.changeLanguage("en");
  expect(getProductSize(bouquet(1))).toBe("1 stem");
  expect(getProductSize(bouquet(25))).toBe("25 stems");
  expect(getProductSize(plant(ProductSize.LARGE))).toBe("Large");
});

test("Russian stem counts use one/few/many forms", async () => {
  await i18n.changeLanguage("ru");
  expect(getProductSize(bouquet(1))).toBe("1 стебель");
  expect(getProductSize(bouquet(11))).toBe("11 стеблей");
  expect(getProductSize(bouquet(25))).toBe("25 стеблей");
  expect(getProductSize(bouquet(51))).toBe("51 стебель");
  expect(getProductSize(bouquet(101))).toBe("101 стебель");
  expect(getProductSize(plant(ProductSize.SET))).toBe("Набор");
});

test("Uzbek sizes", async () => {
  await i18n.changeLanguage("uz");
  expect(getProductSize(bouquet(11))).toBe("11 ta gul");
  expect(getProductSize(plant(ProductSize.NORMAL))).toBe("Oʻrtacha");
});
