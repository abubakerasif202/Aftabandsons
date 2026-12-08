import { fireEvent, render, screen, within } from "@testing-library/react";
import FleetShowcase from "./components/FleetShowcase";
import App from "./App";
import { IMAGES, INSPECTION_SUBJECTS } from "./constants/site";

const subjectList = () =>
  screen.getByRole("list", { name: "Inspection subjects" });

const selectedPanel = () => screen.getByTestId("fleet-selected-panel");

// The panel stacks every subject for the CSS crossfade; only one is exposed.
const shownInPanel = () =>
  Array.from(selectedPanel().children).filter(
    (entry) => entry.getAttribute("aria-hidden") !== "true",
  );

describe("fleet inspection stage", () => {
  test("renders FleetShowcase component with id, testid, and heading", () => {
    render(<FleetShowcase />);

    const section = screen.getByTestId("fleet-showcase-section");
    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute("id", "fleet");
    expect(
      screen.getByRole("heading", { name: /ENGINEERED FOR THE LONG HAUL/i }),
    ).toBeInTheDocument();
  });

  test("shows the chassis picture with an Illustrative alt and visible label", () => {
    render(<FleetShowcase />);

    const picture = screen.getByAltText(/^Illustrative/);
    expect(picture).toHaveAttribute("src", IMAGES.chassis);
    expect(screen.getByText("Illustrative")).toBeVisible();
  });

  test("lists all seven subjects with titles, descriptions and native buttons", () => {
    render(<FleetShowcase />);

    const list = within(subjectList());
    const buttons = list.getAllByRole("button");
    expect(INSPECTION_SUBJECTS).toHaveLength(7);
    expect(buttons).toHaveLength(INSPECTION_SUBJECTS.length);

    INSPECTION_SUBJECTS.forEach((subject, index) => {
      expect(buttons[index]).toHaveAccessibleName(subject.title);
      expect(buttons[index]).toHaveAttribute("type", "button");
      expect(buttons[index]).toHaveAttribute(
        "aria-pressed",
        String(index === 0),
      );
      expect(list.getByText(subject.description)).toBeInTheDocument();
    });
  });

  test("positions hotspots only for subjects the picture shows", () => {
    render(<FleetShowcase />);

    INSPECTION_SUBJECTS.filter((subject) => subject.x === undefined).forEach((subject) => {
      expect(
        screen.queryByRole("button", { name: `Show ${subject.title} on picture` }),
      ).not.toBeInTheDocument();
    });

    INSPECTION_SUBJECTS.filter((subject) => subject.x !== undefined).forEach((subject) => {
      const hotspot = screen.getByRole("button", {
        name: `Show ${subject.title} on picture`,
      });
      expect(hotspot).toHaveStyle({
        left: `${subject.x}%`,
        top: `${subject.y}%`,
      });
    });
  });

  test("selects the first subject in the panel by default", () => {
    render(<FleetShowcase />);

    const shown = shownInPanel();
    expect(shown).toHaveLength(1);
    expect(shown[0]).toHaveTextContent(INSPECTION_SUBJECTS[0].title);
    expect(shown[0]).toHaveTextContent(INSPECTION_SUBJECTS[0].description);
  });

  test("updates the panel and pressed state from the list and from a hotspot", () => {
    render(<FleetShowcase />);
    const [first, second, third] = INSPECTION_SUBJECTS;
    const list = within(subjectList());
    const hotspot = (subject) =>
      screen.getByRole("button", { name: `Show ${subject.title} on picture` });

    fireEvent.click(list.getByRole("button", { name: second.title }));
    expect(shownInPanel()[0]).toHaveTextContent(second.description);
    expect(hotspot(second)).toHaveAttribute("aria-pressed", "true");
    expect(
      list.getByRole("button", { name: first.title }),
    ).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(hotspot(third));
    expect(shownInPanel()).toHaveLength(1);
    expect(shownInPanel()[0]).toHaveTextContent(third.description);
    expect(
      list.getByRole("button", { name: third.title }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("renders FleetShowcase inside App between services and routes network", () => {
    render(<App />);
    expect(screen.getByTestId("fleet-showcase-section")).toBeInTheDocument();
    expect(screen.getByTestId("services-section")).toBeInTheDocument();
  });
});
