import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { store } from "./store";
import App from "./App";
import ContextProvider from "./context/ContextProvider";

// swiper ships ES modules only, which jest in react-scripts cannot load
jest.mock("./screens/homePage", () => () => null);
jest.mock("./screens/productsPage", () => () => null);

test("shows the shop name and login button", () => {
  render(
    <Provider store={store}>
      <ContextProvider>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </ContextProvider>
    </Provider>
  );

  expect(screen.getAllByText("Paradise").length).toBeGreaterThan(0);
  expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
});
