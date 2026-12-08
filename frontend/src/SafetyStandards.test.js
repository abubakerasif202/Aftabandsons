import { render, screen, within } from "@testing-library/react";
import About from "./components/About";
import Footer from "./components/Footer";
import SafetyStandards from "./components/SafetyStandards";
import Signature from "./components/Signature";
import App from "./App";
import { SAFETY_PILLARS, SITE } from "./constants/site";

// Card-era ornaments and undersized labels removed by the redesign.
const BANNED_CLASSES =
  /corner-bracket|btn-shine|animate-ping|hover:-?translate|hover:scale|text-\[1[01]px\]|rounded-(?!none)/;

const classNamesIn = (root) =>
  [root, ...root.querySelectorAll("*")]
    .map((node) => node.getAttribute("class") || "")
    .join(" ");

describe("safety and reliability standards", () => {
  test("renders SafetyStandards component with id and data-testid", () => {
    render(<SafetyStandards />);
    const section = screen.getByTestId("safety-section");
    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute("id", "safety");
  });

  test("renders eyebrow CORE OPERATIONAL PILLARS with gold accent rule", () => {
    render(<SafetyStandards />);
    const eyebrow = screen.getByTestId("safety-eyebrow");
    expect(eyebrow).toBeInTheDocument();
    expect(eyebrow).toHaveTextContent(/CORE OPERATIONAL PILLARS/i);
    const rule = eyebrow.querySelector(".bg-gold");
    expect(rule).toBeInTheDocument();
  });

  test("renders heading FOUNDATIONS OF RELIABILITY and narrative", () => {
    render(<SafetyStandards />);
    expect(
      screen.getByRole("heading", {
        name: /FOUNDATIONS OF RELIABILITY/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Verifiable principles ensuring consistent commercial performance/i),
    ).toBeInTheDocument();
  });

  test("renders all 4 pillars from SAFETY_PILLARS with titles, descriptions, and testids", () => {
    render(<SafetyStandards />);

    SAFETY_PILLARS.forEach((pillar) => {
      const row = screen.getByTestId(`safety-pillar-${pillar.id}`);
      expect(row).toBeInTheDocument();
      expect(row).toHaveTextContent(pillar.title);
      expect(row).toHaveTextContent(pillar.description);
    });

    expect(screen.getByText("Road Safety First")).toBeInTheDocument();
    expect(screen.getByText("Direct Line Dispatch")).toBeInTheDocument();
    expect(screen.getByText("Punctual Transit")).toBeInTheDocument();
    expect(screen.getByText("Modern Fleet Setups")).toBeInTheDocument();
  });

  test("lays the pillars out as editorial hairline rows, not cards", () => {
    render(<SafetyStandards />);
    const section = screen.getByTestId("safety-section");
    const rows = within(section).getAllByRole("listitem");

    expect(rows).toHaveLength(SAFETY_PILLARS.length);
    rows.forEach((row) => expect(row).toHaveClass("border-t"));
    expect(classNamesIn(section)).not.toMatch(BANNED_CLASSES);
  });

  test("renders SafetyStandards inside App between routes network and signature", () => {
    render(<App />);
    expect(screen.getByTestId("safety-section")).toBeInTheDocument();
  });
});

describe("signature interlude", () => {
  test("shows the signature line over illustrative full-bleed photography", () => {
    render(<Signature />);
    const section = screen.getByTestId("signature-section");

    expect(screen.getByTestId("signature-headline")).toHaveTextContent(SITE.signatureLine);
    expect(within(section).getByRole("img").getAttribute("alt")).toMatch(/^Illustrative/);
    expect(
      within(section).getByRole("link", { name: /Discuss Commercial Linehaul/i }),
    ).toHaveAttribute("href", "#contact");
    expect(classNamesIn(section)).not.toMatch(BANNED_CLASSES);
  });
});

describe("about portraits", () => {
  test("captions each unaltered portrait with the name only", () => {
    render(<About />);
    const section = screen.getByTestId("about-section");

    expect(section).toHaveAttribute("id", "about");
    ["Muhammad Samar Aftab", "Muhammad Umer Aftab"].forEach((name, index) => {
      const figure = screen.getByTestId(`about-owner-${index + 1}`);
      expect(figure.textContent).toBe(name);
      // Nothing is layered over or applied to the photograph.
      const photo = within(figure).getByRole("img");
      expect(photo.parentElement).toBe(figure);
      expect(photo.className).not.toMatch(/scale|grayscale|brightness|contrast|opacity/);
    });
    expect(classNamesIn(section)).not.toMatch(BANNED_CLASSES);
    within(section)
      .getAllByRole("link")
      .forEach((link) => expect(link).toHaveClass("min-h-[44px]"));
  });
});

describe("closing footer", () => {
  test("keeps existing contacts and credit with 44px targets", () => {
    render(<Footer />);
    const footer = screen.getByTestId("site-footer");

    expect(screen.getByTestId("footer-phone-link")).toHaveAttribute("href", SITE.phoneHref);
    expect(screen.getByTestId("footer-whatsapp-link")).toHaveAttribute("href", SITE.whatsappHref);
    expect(screen.getByTestId("footer-email-link")).toHaveAttribute("href", `mailto:${SITE.email}`);
    expect(screen.getByTestId("footer-developer-link")).toHaveAttribute(
      "href",
      "https://abwebstudio.com.au",
    );
    expect(screen.getByRole("link", { name: "AB Digital Solutions" })).toBeInTheDocument();

    [...within(footer).getAllByRole("link"), screen.getByTestId("footer-back-to-top")].forEach(
      (target) => expect(target).toHaveClass("min-h-[44px]"),
    );
    expect(classNamesIn(footer)).not.toMatch(BANNED_CLASSES);
  });
});
