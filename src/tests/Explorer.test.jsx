import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../App";

function CurrentPath() {
  const { pathname } = useLocation();
  return <output aria-label="Current path">{pathname}</output>;
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it.each(["/", "/explorer"])("opens the Explorer without authentication from %s", async (path) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <CurrentPath />
    </MemoryRouter>,
  );

  const play = await screen.findByRole("button", { name: "What’s your soundtrack today?" });
  expect(screen.queryByRole("searchbox")).toBeNull();
  await userEvent.click(play);
  expect(screen.getByRole("searchbox", { name: "Pesquisar música" })).toHaveFocus();
  expect(screen.getByLabelText("Current path")).toHaveTextContent(/^\/explorer$/);
});

it("clears the search and returns focus to the input", async () => {
  render(<MemoryRouter initialEntries={["/explorer"]}><App /></MemoryRouter>);
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "What’s your soundtrack today?" }));
  const search = screen.getByRole("searchbox");
  await user.type(search, "Adele");
  await user.click(screen.getByRole("button", { name: "Clear search" }));

  expect(search).toHaveValue("");
  expect(search).toHaveFocus();
  expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();
});

it("shows the loading overlay until the selected track is ready", async () => {
  const track = {
    trackId: 1,
    trackName: "Hello",
    artistName: "Adele",
    collectionName: "25",
    primaryGenreName: "Pop",
    artworkUrl100: "/cover-100x100.png",
    trackTimeMillis: 295000,
  };
  const response = { ok: true, json: async () => ({ results: [track] }) };
  const lookup = Promise.withResolvers();
  vi.stubGlobal("fetch", vi.fn((url) => url.includes("/lookup?") ? lookup.promise : Promise.resolve(response)));
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});

  render(<MemoryRouter initialEntries={["/explorer"]}><App /></MemoryRouter>);
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "What’s your soundtrack today?" }));
  await user.type(screen.getByRole("searchbox"), "Adele");
  await user.click(await screen.findByRole("button", { name: /Hello\s*Adele/ }, { timeout: 2000 }));

  expect(screen.getByRole("status")).toHaveTextContent("Loading...");
  expect(screen.queryByRole("heading", { level: 1 })).toBeNull();

  lookup.resolve(response);
  expect(await screen.findByRole("heading", { level: 1, name: "Hello" })).toBeVisible();
  expect(screen.queryByRole("status")).toBeNull();
});
