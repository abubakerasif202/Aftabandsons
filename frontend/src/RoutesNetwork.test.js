import fs from "fs";
import path from "path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import RoutesNetwork from "./components/RoutesNetwork";
import App from "./App";
import { ROUTES, ROUTE_HUBS, ROUTE_LINKS } from "./constants/site";
import {
  AUSTRALIA_PATH,
  MAP_HEIGHT,
  MAP_VIEWBOX,
  MAP_WIDTH,
  project,
} from "./constants/australiaOutline";

const card = (id) => screen.getByTestId(`route-card-${id}`);
const at = (hub) => project(ROUTE_HUBS[hub].lat, ROUTE_HUBS[hub].lon);

describe("interstate routes network", () => {
  afterEach(() => jest.restoreAllMocks());

  test("renders RoutesNetwork component with id and data-testid", () => {
    render(<RoutesNetwork />);
    expect(screen.getByTestId("routes-section")).toHaveAttribute("id", "routes");
  });

  test("renders headline CONNECTING AUSTRALIA'S MAJOR FREIGHT HUBS", () => {
    render(<RoutesNetwork />);
    expect(
      screen.getByRole("heading", { name: /CONNECTING AUSTRALIA'S MAJOR FREIGHT HUBS/i }),
    ).toBeInTheDocument();
  });

  test("renders all 4 corridors from ROUTES with corridor tags and statuses", () => {
    render(<RoutesNetwork />);

    expect(ROUTES).toHaveLength(4);
    ROUTES.forEach((route) => {
      const item = card(route.id);
      expect(item).toHaveAttribute("tabindex", "0");
      expect(within(item).getByText(route.name)).toBeInTheDocument();
      expect(item).toHaveTextContent(route.corridorTag);
      expect(item).toHaveTextContent(route.status);
      expect(item).toHaveTextContent(route.description);
    });
  });

  test("states the lines are indicative and keeps the availability sentence", () => {
    render(<RoutesNetwork />);
    const section = screen.getByTestId("routes-section");
    expect(section).toHaveTextContent("Availability and scheduling are confirmed for each enquiry.");
    expect(section).toHaveTextContent(
      "Lines are indicative connections between cities, not road paths and not live vehicle locations.",
    );
  });

  test("lists the corridors before the map so mobile reads list first", () => {
    render(<RoutesNetwork />);
    const order = card(ROUTES[3].id).compareDocumentPosition(screen.getByTestId("routes-visualizer"));
    expect(order & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test("draws the Australia outline with hubs placed by the shared projection", () => {
    render(<RoutesNetwork />);
    const svg = screen.getByTestId("routes-map-svg");
    expect(svg).toHaveAttribute("viewBox", MAP_VIEWBOX);
    expect(screen.getByTestId("routes-map-outline")).toHaveAttribute("d", AUSTRALIA_PATH);

    Object.entries(ROUTE_HUBS).forEach(([id, hub]) => {
      const marker = screen.getByTestId(`route-hub-${id}`);
      expect(Number(marker.getAttribute("cx"))).toBeCloseTo(at(id).x, 3);
      expect(Number(marker.getAttribute("cy"))).toBeCloseTo(at(id).y, 3);
      expect(screen.getByTestId(`route-label-${id}`)).toHaveTextContent(hub.name);
    });
  });

  test("draws exactly the three fixed corridors between their city pairs", () => {
    render(<RoutesNetwork />);
    expect(screen.getAllByTestId(/^route-line-(?!active)/)).toHaveLength(3);

    Object.entries(ROUTE_LINKS).forEach(([id, [from, to]]) => {
      expect(screen.getByTestId(`route-line-${id}`)).toHaveAttribute(
        "d",
        `M${at(from).x} ${at(from).y}L${at(to).x} ${at(to).y}`,
      );
    });
  });

  test("highlights the selected corridor and draws no line for regional and custom", () => {
    render(<RoutesNetwork />);
    const lineD = (id) => screen.getByTestId(`route-line-${id}`).getAttribute("d");
    expect(screen.getByTestId("route-line-active")).toHaveAttribute("d", lineD(ROUTES[0].id));

    fireEvent.click(card("sydney-brisbane"));
    expect(screen.getByTestId("route-line-active")).toHaveAttribute("d", lineD("sydney-brisbane"));

    fireEvent.click(card("regional-custom"));
    expect(screen.queryByTestId("route-line-active")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Regional & Custom");
  });

  test("does not animate the route line when reduced motion is requested", () => {
    render(<RoutesNetwork />);
    fireEvent.click(card("sydney-brisbane"));
    expect(screen.getByTestId("route-line-active")).not.toHaveClass("route-draw");
    expect(screen.getByTestId("routes-visualizer").querySelector("animateMotion")).toBeNull();
  });

  test("draws the route line on selection when motion is allowed", () => {
    jest.spyOn(require("framer-motion"), "useReducedMotion").mockReturnValue(false);
    render(<RoutesNetwork />);
    expect(screen.getByTestId("route-line-active")).not.toHaveClass("route-draw");

    fireEvent.click(card("sydney-brisbane"));
    const line = screen.getByTestId("route-line-active");
    expect(line).toHaveClass("route-draw");
    expect(line).toHaveAttribute("pathLength", "1");
  });

  test("renders RoutesNetwork inside App as part of landing page", () => {
    render(<App />);
    expect(screen.getByTestId("routes-section")).toBeInTheDocument();
  });
});

describe("Australia outline data", () => {
  test("places the hubs in their relative geographic positions inside the map", () => {
    expect(at("brisbane").y).toBeLessThan(at("sydney").y);
    expect(at("sydney").y).toBeLessThan(at("melbourne").y);
    expect(at("adelaide").x).toBeLessThan(at("melbourne").x);
    expect(at("melbourne").x).toBeLessThan(at("sydney").x);
    Object.keys(ROUTE_HUBS).forEach((id) => {
      expect(at(id).x).toBeGreaterThan(0);
      expect(at(id).x).toBeLessThan(MAP_WIDTH);
      expect(at(id).y).toBeGreaterThan(0);
      expect(at(id).y).toBeLessThan(MAP_HEIGHT);
    });
  });

  test("holds two closed shapes (mainland and Tasmania) in a file under 15 KB", () => {
    expect(AUSTRALIA_PATH.match(/M/g)).toHaveLength(2);
    expect(AUSTRALIA_PATH.match(/Z/g)).toHaveLength(2);
    const file = path.join(__dirname, "constants", "australiaOutline.js");
    expect(fs.statSync(file).size).toBeLessThan(15000);
  });
});

test("routes support persistent keyboard and touch selection", () => {
  render(<RoutesNetwork />);
  const selected = card("sydney-brisbane");
  fireEvent.keyDown(selected, { key: "Enter" });
  fireEvent.blur(selected);
  expect(selected).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(card("melbourne-adelaide"));
  expect(selected).toHaveAttribute("aria-pressed", "false");
  expect(card("melbourne-adelaide")).toHaveAttribute("aria-pressed", "true");
});
