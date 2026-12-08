import { fireEvent, render, screen, within } from "@testing-library/react";
import RoutesNetwork from "./components/RoutesNetwork";
import App from "./App";
import { ROUTES } from "./constants/site";

describe("interstate routes network", () => {
  test("renders RoutesNetwork component with id and data-testid", () => {
    render(<RoutesNetwork />);
    const section = screen.getByTestId("routes-section");
    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute("id", "routes");
  });

  test("renders headline CONNECTING AUSTRALIA'S MAJOR FREIGHT HUBS", () => {
    render(<RoutesNetwork />);
    expect(
      screen.getByRole("heading", {
        name: /CONNECTING AUSTRALIA'S MAJOR FREIGHT HUBS/i,
      }),
    ).toBeInTheDocument();
  });

  test("renders all 4 corridors from ROUTES with corridor tags and statuses", () => {
    render(<RoutesNetwork />);

    ROUTES.forEach((route) => {
      const card = screen.getByTestId(`route-card-${route.id}`);
      expect(card).toBeInTheDocument();
      expect(card).toHaveTextContent(route.name);
      expect(card).toHaveTextContent(route.corridorTag);
      expect(card).toHaveTextContent(route.status);
    });

    expect(within(screen.getByTestId("route-card-melbourne-sydney")).getByText("Melbourne <-> Sydney")).toBeInTheDocument();
    expect(within(screen.getByTestId("route-card-sydney-brisbane")).getByText("Sydney <-> Brisbane")).toBeInTheDocument();
    expect(within(screen.getByTestId("route-card-melbourne-adelaide")).getByText("Melbourne <-> Adelaide")).toBeInTheDocument();
    expect(within(screen.getByTestId("route-card-regional-custom")).getByText("Regional & Custom")).toBeInTheDocument();
  });

  test("renders SVG route visualizer with pickup, delivery nodes and respects useReducedMotion", () => {
    render(<RoutesNetwork />);

    const visualizer = screen.getByTestId("routes-visualizer");
    expect(visualizer).toBeInTheDocument();

    const svg = screen.getByTestId("routes-map-svg");
    expect(svg).toBeInTheDocument();

    expect(screen.getByTestId("visualizer-node-pickup")).toBeInTheDocument();
    expect(screen.getByTestId("visualizer-node-delivery")).toBeInTheDocument();
    expect(within(svg).getByText(/PICKUP/i)).toBeInTheDocument();
    expect(within(svg).getByText(/DELIVERY/i)).toBeInTheDocument();

    // Since useReducedMotion returns true in jest.mock, animated pulse elements should not be rendered
    expect(visualizer.querySelector("animateMotion")).not.toBeInTheDocument();
  });

  test("renders RoutesNetwork inside App as part of landing page", () => {
    render(<App />);
    expect(screen.getByTestId("routes-section")).toBeInTheDocument();
  });
});

test("routes support persistent keyboard and touch selection", () => {
  render(<RoutesNetwork />);
  const card = screen.getByTestId("route-card-sydney-brisbane");
  fireEvent.keyDown(card, { key: "Enter" });
  fireEvent.blur(card);
  expect(card).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByTestId("route-card-melbourne-adelaide"));
  expect(card).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByTestId("route-card-melbourne-adelaide")).toHaveAttribute("aria-pressed", "true");
});
