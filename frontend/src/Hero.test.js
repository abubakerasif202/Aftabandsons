import { render, screen } from "@testing-library/react";
import App from "./App";
import Hero from "./components/Hero";

describe("hero", () => {
  test("shows the headline and both actions", () => {
    render(<Hero />);

    expect(screen.getByTestId("hero-headline")).toHaveTextContent("Australia");
    expect(screen.getByTestId("hero-headline")).toHaveTextContent("Moving");
    expect(screen.getByText("Moving")).toHaveClass("text-brand");

    const quote = screen.getByTestId("hero-quote-button");
    expect(quote).toHaveAttribute("href", "#contact");
    expect(quote).toHaveTextContent("Request a Freight Quote");

    const services = screen.getByTestId("hero-services-button");
    expect(services).toHaveAttribute("href", "#services");
    expect(services).toHaveTextContent("Explore Our Services");
  });

  test("has no intro overlay, marquee, truck animation or unconfirmed claims", () => {
    render(<App />);

    expect(screen.queryByTestId("opening-intro")).not.toBeInTheDocument();
    expect(screen.queryByTestId("hero-opening-truck")).not.toBeInTheDocument();
    expect(document.querySelector(".animate-marquee")).toBeNull();
    expect(document.querySelector(".animate-radar-ping")?.closest("#home, header") ?? null).toBeNull();
    expect(document.body.textContent).not.toMatch(/pre-trip safety audited/i);
  });
});
