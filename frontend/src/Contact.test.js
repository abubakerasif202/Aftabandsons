import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Contact from "./components/Contact";
import { SERVICE_OPTIONS, SITE } from "./constants/site";

describe("Web3Forms quote form", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders the quote fields and direct contact fallbacks", () => {
    render(<Contact />);

    expect(screen.getByTestId("quote-form")).toBeInTheDocument();
    expect(screen.getByTestId("quote-name-input")).toBeInTheDocument();
    expect(screen.getByTestId("quote-email-input")).toBeInTheDocument();
    expect(screen.getByTestId("quote-service-select")).toBeInTheDocument();
    expect(screen.getByTestId("quote-message-input")).toBeInTheDocument();
    expect(screen.getByTestId("quote-submit-button")).toBeInTheDocument();
  });

  test("validates required quote details before submission", () => {
    render(<Contact />);
    fireEvent.click(screen.getByTestId("quote-submit-button"));
    expect(screen.getByTestId("quote-name-error")).toBeInTheDocument();
    expect(screen.getByTestId("quote-email-error")).toBeInTheDocument();
    expect(screen.getByTestId("quote-service-error")).toBeInTheDocument();
    expect(screen.getByTestId("quote-message-error")).toBeInTheDocument();
    expect(screen.getByTestId("quote-pickup-error")).toBeInTheDocument();
    expect(screen.getByTestId("quote-destination-error")).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("submits valid freight details to Web3Forms", async () => {
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    render(<Contact />);
    fireEvent.change(screen.getByTestId("quote-name-input"), { target: { value: "Test Customer" } });
    fireEvent.change(screen.getByTestId("quote-email-input"), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByTestId("quote-service-select"), { target: { value: SERVICE_OPTIONS[0] } });
    fireEvent.change(screen.getByTestId("quote-message-input"), { target: { value: "Freight from Sydney to Melbourne next week." } });
    fireEvent.change(screen.getByTestId("quote-pickup-input"), { target: { value: "Sydney 2000" } });
    fireEvent.change(screen.getByTestId("quote-destination-input"), { target: { value: "Melbourne 3000" } });
    fireEvent.click(screen.getByTestId("quote-submit-button"));

    await waitFor(() => expect(screen.getByTestId("quote-success-message")).toBeInTheDocument());
    expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual(expect.objectContaining({ pickup: "Sydney 2000", destination: "Melbourne 3000", service: SERVICE_OPTIONS[0] }));
    expect(global.fetch).toHaveBeenCalledWith(
      "https://api.web3forms.com/submit",
      expect.objectContaining({ method: "POST" }),
    );
  });

  test("keeps the verified phone, email and accessible direct-contact links", () => {
    render(<Contact />);

    expect(screen.getByTestId("contact-call-button")).toHaveAttribute("href", SITE.phoneHref);
    expect(screen.getByTestId("contact-call-button")).toHaveTextContent(SITE.phoneDisplay);
    expect(screen.getByTestId("contact-email-button")).toHaveAttribute(
      "href",
      `mailto:${SITE.email}`,
    );
    expect(screen.getByTestId("contact-email-button")).toHaveTextContent(SITE.email);
    expect(document.body.textContent).not.toMatch(/555[-\s)]|your@email|example\.com\.au/i);
  });

  test("groups the fields into you, journey and freight on one page", () => {
    render(<Contact />);

    const inGroup = (name, ids) => {
      const group = screen.getByRole("group", { name });
      ids.forEach((id) => expect(group).toContainElement(screen.getByTestId(id)));
    };
    inGroup("About you", ["quote-name-input", "quote-email-input", "quote-phone-input"]);
    inGroup("Your freight journey", ["quote-service-select", "quote-pickup-input", "quote-destination-input", "quote-date-input"]);
    inGroup("Your freight", ["quote-load-input", "quote-message-input"]);
    expect(document.body.textContent).not.toMatch(/Direct Dispatch Active/i);
  });

  test("keeps square corners and the WhatsApp fallback", () => {
    render(<Contact />);

    expect(screen.getByTestId("quote-submit-button")).toHaveClass("btn-primary");
    expect(screen.getByTestId("contact-whatsapp-button")).toHaveAttribute("href", SITE.whatsappHref);
    ["contact-call-button", "contact-whatsapp-button", "contact-email-button"].forEach((id) => {
      expect(screen.getByTestId(id)).toHaveClass("rounded-none");
    });
  });
});
