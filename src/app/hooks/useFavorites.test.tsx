import { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import useFavorites, { favoritesKey } from "./useFavorites";
import { GlobalContext } from "./useGlobals";
import { Member } from "../../lib/types/member";

const member = { _id: "m1", memberNick: "rose" } as Member;

/** Who is logged in; change it and call rerender() to simulate login */
let currentMember: Member | null = null;

const Wrapper = ({ children }: { children: ReactNode }) => (
  <GlobalContext.Provider
    value={{
      authMember: currentMember,
      setAuthMember: () => {},
      orderBuilder: new Date(),
      setOrderBuilder: () => {},
    }}
  >
    {children}
  </GlobalContext.Provider>
);

const renderFavorites = (authMember: Member | null) => {
  currentMember = authMember;
  return renderHook(() => useFavorites(), { wrapper: Wrapper });
};

const stored = (key: string) => JSON.parse(localStorage.getItem(key) ?? "[]");

beforeEach(() => localStorage.clear());

test("guests save favorites under favorites:guest", () => {
  const { result } = renderFavorites(null);
  expect(result.current.favorites).toEqual([]);

  act(() => result.current.toggleFavorite("p1"));
  expect(result.current.isFavorite("p1")).toBe(true);
  expect(stored("favorites:guest")).toEqual(["p1"]);

  act(() => result.current.toggleFavorite("p1"));
  expect(result.current.isFavorite("p1")).toBe(false);
  expect(localStorage.getItem("favorites:guest")).toBeNull();
});

test("members save favorites under favorites:<memberId>", () => {
  const { result } = renderFavorites(member);
  act(() => result.current.toggleFavorite("p2"));
  expect(favoritesKey(member._id)).toBe("favorites:m1");
  expect(stored("favorites:m1")).toEqual(["p2"]);
  expect(localStorage.getItem("favorites:guest")).toBeNull();
});

test("guest favorites are merged into the member's list after login", () => {
  localStorage.setItem("favorites:m1", JSON.stringify(["p1", "p2"]));
  const { result, rerender } = renderFavorites(null);
  act(() => result.current.toggleFavorite("p2"));
  act(() => result.current.toggleFavorite("p3"));

  currentMember = member;
  rerender();

  expect(result.current.favorites).toEqual(["p1", "p2", "p3"]);
  expect(stored("favorites:m1")).toEqual(["p1", "p2", "p3"]);
  expect(localStorage.getItem("favorites:guest")).toBeNull();
});

test("two components using the hook stay in step", () => {
  const first = renderFavorites(member);
  const second = renderFavorites(member);
  act(() => first.result.current.toggleFavorite("p9"));
  expect(second.result.current.isFavorite("p9")).toBe(true);
});

test("broken stored data is ignored", () => {
  localStorage.setItem("favorites:guest", "{not json");
  const { result } = renderFavorites(null);
  expect(result.current.favorites).toEqual([]);
});
