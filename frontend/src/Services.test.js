import { fireEvent, render, screen } from "@testing-library/react";
import Services from "./components/Services";
import { SERVICES } from "./constants/site";

describe("services", () => {
  test("renders every supplied service card and links each to contact", () => {
    render(<Services />);

    expect(screen.getAllByRole("link")).toHaveLength(SERVICES.length);
    SERVICES.forEach((service, index) => {
      const card = screen.getByTestId(`service-card-${service.id}`);
      expect(card).toHaveAttribute("href", "#contact");
      // Visible text is the accessible name (WCAG 2.5.3).
      expect(card).not.toHaveAttribute("aria-label");
      expect(card).toHaveTextContent(`Enquire about ${service.title}`);
      const spread = screen.getByTestId(`service-spread-${service.id}`);
      expect(spread).toHaveTextContent(service.title);

      const expectedIndex = String(index + 1).padStart(2, "0");
      const indexEl = screen.getByTestId(`service-index-${service.id}`);
      expect(indexEl).toHaveTextContent(expectedIndex);

      expect(spread.querySelector("img")).toHaveAttribute("src", service.image);
      expect(spread).toHaveTextContent(service.description);
    });
  });

  test("opens with the scale of Australia band before the first service", () => {
    render(<Services />);

    const section = screen.getByTestId("services-section");
    const band = screen.getByTestId("services-scale-band");
    expect(section).toHaveAttribute("id", "services");
    expect(section).toContainElement(band);
    expect(band).toHaveTextContent("The scale of Australia");

    const photo = band.querySelector("img");
    expect(photo).toHaveAttribute("src", "/assets/service-interstate-freight.webp");
    expect(photo).toHaveAttribute("alt", "");

    const firstCard = screen.getByTestId(`service-card-${SERVICES[0].id}`);
    expect(
      band.compareDocumentPosition(firstCard) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  test("orders each spread image first and labels photography as illustrative", () => {
    render(<Services />);

    SERVICES.forEach((service) => {
      const spread = screen.getByTestId(`service-spread-${service.id}`);
      const img = spread.querySelector("img");
      const title = spread.querySelector("h3");
      expect(
        img.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    screen
      .getByTestId("services-section")
      .querySelectorAll("img")
      .forEach((img) => {
        expect(img.getAttribute("alt")).toMatch(/^(Illustrative|$)/);
      });
  });

  test("each enquiry link passes its service title to the selection handler", () => {
    const onSelectService = jest.fn();
    render(<Services onSelectService={onSelectService} />);

    SERVICES.forEach((service) => {
      fireEvent.click(screen.getByTestId(`service-card-${service.id}`));
      expect(onSelectService).toHaveBeenLastCalledWith(service.title);
    });
    expect(onSelectService).toHaveBeenCalledTimes(SERVICES.length);
  });
});
