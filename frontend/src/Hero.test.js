import { render, screen } from "@testing-library/react";
import Hero from "./components/Hero";

describe("hero", () => {
  test("renders the hero section with radar beacon, headlines, CTAs, and capability badges", () => {
    render(<Hero />);

    expect(screen.getByTestId("hero-opening-truck")).toBeInTheDocument();
    expect(screen.getByTestId("hero-radar-pulse")).toBeInTheDocument();
    expect(screen.getByTestId("hero-headline")).toHaveTextContent("Australia");
    expect(screen.getByTestId("hero-headline")).toHaveTextContent("Moving");

    const quoteBtn = screen.getByTestId("hero-quote-button");
    expect(quoteBtn).toHaveAttribute("href", "#contact");
    expect(quoteBtn).toHaveTextContent("Request a Freight Quote");

    const servicesBtn = screen.getByTestId("hero-services-button");
    expect(servicesBtn).toHaveAttribute("href", "#services");
    expect(servicesBtn).toHaveTextContent("View Fleet & Services");

    const attributes = screen.getByTestId("hero-attributes");
    expect(attributes).toHaveTextContent("Interstate Linehaul");
    expect(attributes).toHaveTextContent("B-Double Capability");
    expect(attributes).toHaveTextContent("Direct Line Dispatch");
  });
});
