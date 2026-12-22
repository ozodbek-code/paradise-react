import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { act } from "react-dom/test-utils";
import i18n from "../i18n";
import { store } from "./store";
import App from "./App";
import ContextProvider from "./context/ContextProvider";

// swiper ships ES modules only, which jest in react-scripts cannot load
jest.mock("./screens/homePage", () => () => null);
jest.mock("./screens/productsPage", () => () => null);

const renderApp = () =>
  render(
    <Provider store={store}>
      <ContextProvider>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </ContextProvider>
    </Provider>
  );

afterEach(async () => {
  await act(async () => {
    await i18n.changeLanguage("en");
  });
  localStorage.clear();
});

test("shows the shop name and login button", () => {
  renderApp();

  expect(screen.getAllByText("Paradise").length).toBeGreaterThan(0);
  expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
});

test("switching to RU translates the Log in button", async () => {
  renderApp();

  const ru = screen.getByRole("button", { name: "RU" });
  expect(ru).toHaveAttribute("aria-pressed", "false");

  fireEvent.click(ru);

  expect(await screen.findByRole("button", { name: "Войти" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Log in" })).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "RU" })).toHaveAttribute("aria-pressed", "true");
  expect(document.documentElement.lang).toBe("ru");
  expect(localStorage.getItem("lang")).toBe("ru");
});
