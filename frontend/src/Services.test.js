import { render, screen } from "@testing-library/react";
import Services from "./components/Services";
import { SERVICES } from "./constants/site";

describe("services", () => {
  test("renders every supplied service card and links each to contact", () => {
    render(<Services />);

    expect(screen.getAllByRole("link")).toHaveLength(SERVICES.length);
    SERVICES.forEach((service, index) => {
      const card = screen.getByTestId(`service-card-${service.id}`);
      expect(card).toHaveAttribute("href", "#contact");
      expect(card).toHaveAccessibleName(`Enquire about ${service.title}`);
      expect(card).toHaveTextContent(service.title);

      const expectedIndex = String(index + 1).padStart(2, "0");
      const indexEl = screen.getByTestId(`service-index-${service.id}`);
      expect(indexEl).toHaveTextContent(expectedIndex);

      const img = card.querySelector("img");
      expect(img).toHaveAttribute("src", service.image);
    });
  });
});
