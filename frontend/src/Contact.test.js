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

  test("verifies sharp styling for inputs, submit button, and verified direct channels", () => {
    render(<Contact />);

    const submitBtn = screen.getByTestId("quote-submit-button");
    expect(submitBtn.className).toContain("bg-[#C81010]");

    const callBtn = screen.getByTestId("contact-call-button");
    expect(callBtn.className).toContain("border-[#C0C0C0]");
    expect(callBtn.className).toContain("rounded-none");

    const whatsappBtn = screen.getByTestId("contact-whatsapp-button");
    expect(whatsappBtn).toHaveAttribute("href", SITE.whatsappHref);
    expect(whatsappBtn.className).toContain("rounded-none");

    const emailBtn = screen.getByTestId("contact-email-button");
    expect(emailBtn).toHaveAttribute("href", `mailto:${SITE.email}`);
    expect(emailBtn.className).toContain("rounded-none");
  });
});
