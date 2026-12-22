import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { act } from "react-dom/test-utils";
import i18n from "../../../i18n";
import StockNote from "./StockNote";
import ProductTile from "./ProductTile";
import { GlobalContext } from "../../hooks/useGlobals";
import { Product } from "../../../lib/types/product";
import { ProductCollection, ProductSize } from "../../../lib/enums/product.enam";

const product = (leftCount: number) =>
  ({
    _id: "p1",
    productName: "Red roses",
    productCollection: ProductCollection.BOUQUET,
    productStemCount: 11,
    productSize: ProductSize.NORMAL,
    productPrice: 40,
    productLeftCount: leftCount,
    productImages: ["uploads/rose.jpg"],
    productViews: 3,
  } as unknown as Product);

afterEach(async () => {
  await act(async () => {
    await i18n.changeLanguage("en");
  });
});

test("shows Only N left from 1 to 5", () => {
  const { rerender } = render(<StockNote leftCount={3} />);
  expect(screen.getByText("Only 3 left")).toBeInTheDocument();

  rerender(<StockNote leftCount={5} />);
  expect(screen.getByText("Only 5 left")).toBeInTheDocument();
});

test("shows Sold out at 0", () => {
  render(<StockNote leftCount={0} />);
  expect(screen.getByText("Sold out")).toBeInTheDocument();
});

test("shows nothing when stock is not low", () => {
  const { container } = render(<StockNote leftCount={6} />);
  expect(container).toBeEmptyDOMElement();
});

test("stock text follows the language", async () => {
  await act(async () => {
    await i18n.changeLanguage("ru");
  });
  render(<StockNote leftCount={3} />);
  expect(screen.getByText("Осталось всего 3 шт.")).toBeInTheDocument();
});

test("a sold-out product card says Sold out and keeps its heart button", () => {
  localStorage.clear();
  render(
    <GlobalContext.Provider
      value={{
        authMember: null,
        setAuthMember: () => {},
        orderBuilder: new Date(),
        setOrderBuilder: () => {},
      }}
    >
      <MemoryRouter>
        <ProductTile product={product(0)} />
      </MemoryRouter>
    </GlobalContext.Provider>
  );
  expect(screen.getByText("Sold out")).toBeInTheDocument();
  const heart = screen.getByRole("button", { name: "Add to favorites" });
  expect(heart).toHaveAttribute("aria-pressed", "false");
});
