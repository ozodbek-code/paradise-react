import i18n from "../i18n";
import { getDeliveryRange, validateCheckout } from "./checkout";
import { translateMessage } from "./sweetAlert";

// a fixed "now": 22 Dec 2026, 18:00 local time
const now = new Date(2026, 11, 22, 18, 0);

test("delivery range runs from today to 30 days ahead, tomorrow by default", () => {
  expect(getDeliveryRange(now)).toEqual({
    min: "2026-12-22",
    max: "2027-01-21",
    defaultValue: "2026-12-23",
  });
});

test("checkout validation matches the backend rules", () => {
  expect(validateCheckout("2026-12-23", "Happy birthday!", now)).toEqual({});
  expect(validateCheckout("2027-01-21", "", now)).toEqual({});
  expect(validateCheckout("", "", now).deliveryDate).toBe("checkout.errors.dateRequired");
  expect(validateCheckout("2026-12-21", "", now).deliveryDate).toBe("checkout.errors.dateOutOfRange");
  expect(validateCheckout("2027-01-22", "", now).deliveryDate).toBe("checkout.errors.dateOutOfRange");
  expect(validateCheckout("2026-12-23", "x".repeat(151), now).giftMessage).toBe(
    "checkout.errors.giftTooLong"
  );
  // surrounding spaces are trimmed, as on the backend
  expect(validateCheckout("2026-12-23", ` ${"x".repeat(150)} `, now)).toEqual({});
});

describe("backend error messages", () => {
  afterAll(() => i18n.changeLanguage("en"));

  test("stock error names the product, in the current language", async () => {
    await i18n.changeLanguage("ru");
    expect(translateMessage("Not enough stock: Red roses", "Red roses")).toBe(
      "К сожалению, «Red roses» не хватает на складе. Уменьшите количество в корзине и попробуйте снова."
    );
    expect(translateMessage("Gift message must be at most 150 characters")).toBe(
      "Текст открытки — не больше 150 символов."
    );
  });

  test("unknown messages are shown unchanged", async () => {
    await i18n.changeLanguage("uz");
    expect(translateMessage("Some new backend error")).toBe("Some new backend error");
  });
});
