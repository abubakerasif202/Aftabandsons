// Post-build check: essential text and actions must be present and visible
// in the prerendered HTML, before any JavaScript runs.
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const htmlPath = path.resolve(__dirname, "..", "build", "index.html");
const { document } = new JSDOM(fs.readFileSync(htmlPath, "utf8")).window;

const HIDDEN = /(?:^|;)\s*(?:opacity\s*:\s*0(?![.\d])|visibility\s*:\s*hidden|display\s*:\s*none)/i;

const isVisible = (element) => {
  for (let node = element; node; node = node.parentElement) {
    if (HIDDEN.test(node.getAttribute("style") || "")) return false;
  }
  return true;
};

const normalise = (value) => value.replace(/\s+/g, " ").trim().toLowerCase();

const hasVisibleText = (text) =>
  Array.from(document.querySelectorAll("#root *")).some(
    (el) => normalise(el.textContent).includes(normalise(text)) && el.children.length < 8 && isVisible(el),
  );

const REQUIRED_TEXT = [
  "Keeps Moving",
  "Request a Freight Quote",
  "Explore Our Services",
  "Truck Transport",
  "B-Double Freight",
  "Local Deliveries",
  "Interstate Freight",
  "Melbourne <-> Sydney",
  "Sydney <-> Brisbane",
  "Melbourne <-> Adelaide",
  "Regional & Custom",
  "Engineered for the Long Haul",
  "Coupling and turntable",
  "Foundations of Reliability",
  "On Every Road, Australia Keeps Moving",
  "Muhammad Samar Aftab",
  "Muhammad Umer Aftab",
  "Let's Move Your Freight",
  "admin@aftabandsons.com.au",
];

const source = fs.readFileSync(path.resolve(__dirname, "..", "src", "constants", "site.js"), "utf8");
const servicesBlock = source.slice(source.indexOf("export const SERVICES = ["), source.indexOf("export const SERVICE_OPTIONS"));
const descriptions = [...servicesBlock.matchAll(/description:\s*(["'`])([\s\S]*?)\1/g)].map((match) => match[2]);

const failures = [...REQUIRED_TEXT, ...descriptions].filter((text) => !hasVisibleText(text));
if (descriptions.length !== 4) failures.push(`expected 4 service descriptions, found ${descriptions.length}`);
if (document.querySelectorAll("h1").length !== 1) failures.push("expected exactly one h1");

if (failures.length) {
  console.error("Prerender check failed. Missing or hidden:\n- " + failures.join("\n- "));
  process.exit(1);
}
console.log(`Prerender check passed (${REQUIRED_TEXT.length + descriptions.length} strings visible).`);
