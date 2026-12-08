import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import Header from "./components/Header";
import MobileActions from "./components/MobileActions";
import { NAV, SITE } from "./constants/site";

describe("header and navigation", () => {
  test("renders the sharp logo, primary navigation and quote CTA", () => {
    render(<Header />);

    expect(screen.getByTestId("nav-logo")).toHaveAttribute("href", "#home");
    expect(screen.getByTestId("nav-logo").querySelector("img")).toHaveAttribute(
      "src",
      "/assets/logo-horizontal.webp",
    );
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByTestId("nav-quote-button")).toHaveAttribute("href", "#contact");
  });

  test("renders all navigation links from NAV in desktop navigation", () => {
    render(<Header />);
    const desktopNav = screen.getByTestId("nav-desktop");

    NAV.forEach((item) => {
      const link = within(desktopNav).getByRole("link", { name: item.label });
      expect(link).toHaveAttribute("href", item.href);
    });

    ["#services", "#fleet", "#routes", "#safety", "#about", "#contact"].forEach((href) => {
      expect(desktopNav.querySelector(`a[href="${href}"]`)).toBeInTheDocument();
    });
  });

  test("opens mobile menu and renders all NAV links in the dialog", async () => {
    render(<Header />);

    fireEvent.click(screen.getByTestId("nav-mobile-menu-button"));
    const dialog = screen.getByRole("dialog", { name: "Navigation Menu" });
    expect(dialog).toBeInTheDocument();

    NAV.forEach((item) => {
      const link = within(dialog).getByRole("link", { name: item.label });
      expect(link).toHaveAttribute("href", item.href);
    });

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Navigation Menu" })).not.toBeInTheDocument(),
    );
  });

  test("renders MobileActions component with Call and Quote Request buttons", () => {
    render(<MobileActions />);

    const actionsNav = screen.getByTestId("mobile-actions");
    expect(actionsNav).toBeInTheDocument();

    const callButton = screen.getByTestId("mobile-call-action");
    expect(callButton).toHaveAttribute("href", SITE.phoneHref);
    expect(callButton).toHaveTextContent(/Call/i);

    const quoteButton = screen.getByTestId("mobile-quote-action");
    expect(quoteButton).toHaveAttribute("href", "#contact");
    expect(quoteButton).toHaveTextContent(/Quote Request|Request Quote/i);
  });
});
