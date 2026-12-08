import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import Reveal from "./motion/Reveal";
import { ROUTES, ROUTE_HUBS, ROUTE_LINKS } from "../constants/site";
import {
  AUSTRALIA_PATH,
  MAP_HEIGHT,
  MAP_VIEWBOX,
  MAP_WIDTH,
  project,
} from "../constants/australiaOutline";

const HUBS = Object.entries(ROUTE_HUBS).map(([id, hub]) => ({
  id,
  name: hub.name,
  ...project(hub.lat, hub.lon),
}));

const hubById = Object.fromEntries(HUBS.map((hub) => [hub.id, hub]));

const CORRIDORS = Object.entries(ROUTE_LINKS).map(([id, [from, to]]) => ({
  id,
  hubs: [from, to],
  d: `M${hubById[from].x} ${hubById[from].y}L${hubById[to].x} ${hubById[to].y}`,
}));

// Labels are HTML over the SVG so they keep their size at every map width.
// East coast labels sit west of their dot so they never leave the map.
const LABEL_PLACEMENT = {
  adelaide: "-translate-x-full -translate-y-full -ml-1",
  melbourne: "-translate-x-full translate-y-1",
  sydney: "-translate-x-full -translate-y-[85%] -ml-2",
  brisbane: "-translate-x-full -translate-y-1/2 -ml-3",
};

const percent = (value, total) => `${(value / total) * 100}%`;

const RouteMap = ({ activeId, draw }) => {
  const active = CORRIDORS.find((corridor) => corridor.id === activeId);

  return (
    <div className="relative mx-auto w-full max-w-[44rem]">
      <svg
        id="freight-route-map"
        data-testid="routes-map-svg"
        viewBox={MAP_VIEWBOX}
        className="block h-auto w-full select-none"
        role="img"
        aria-label="Map of Australia with indicative connections between Melbourne, Sydney, Brisbane and Adelaide"
      >
        <path
          data-testid="routes-map-outline"
          d={AUSTRALIA_PATH}
          className="fill-graphite stroke-silver/60"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {CORRIDORS.map((corridor) => (
          <path
            key={corridor.id}
            data-testid={`route-line-${corridor.id}`}
            d={corridor.d}
            className="fill-none stroke-silver/50"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
        ))}
        {active && (
          <path
            key={active.id}
            data-testid="route-line-active"
            d={active.d}
            pathLength="1"
            className={`fill-none stroke-gold ${draw ? "route-draw" : ""}`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
        {HUBS.map((hub) => (
          <circle
            key={hub.id}
            data-testid={`route-hub-${hub.id}`}
            cx={hub.x}
            cy={hub.y}
            r="4.5"
            className={`stroke-gold ${active?.hubs.includes(hub.id) ? "fill-gold" : "fill-carbon"}`}
            strokeWidth="2"
          />
        ))}
      </svg>
      <div aria-hidden="true">
        {HUBS.map((hub) => (
          <span
            key={hub.id}
            data-testid={`route-label-${hub.id}`}
            className={`absolute whitespace-nowrap bg-carbon/80 px-1 text-xs font-bold uppercase leading-4 tracking-wide text-snow ${LABEL_PLACEMENT[hub.id] ?? ""}`}
            style={{ left: percent(hub.x, MAP_WIDTH), top: percent(hub.y, MAP_HEIGHT) }}
          >
            {hub.name}
          </span>
        ))}
      </div>
    </div>
  );
};

const RouteOption = ({ route, isSelected, onSelect }) => {
  const titleId = `route-title-${route.id}`;
  const detailsId = `route-details-${route.id}`;

  return (
    <div
      data-testid={`route-card-${route.id}`}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-labelledby={titleId}
      aria-describedby={detailsId}
      aria-controls="freight-route-map"
      onClick={() => onSelect(route.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(route.id);
        }
      }}
      className={`min-h-[44px] cursor-pointer border-b border-l-2 border-b-silver/20 py-5 pl-4 pr-2 transition-colors ${
        isSelected ? "border-l-gold bg-graphite" : "border-l-transparent hover:bg-graphite/60"
      }`}
    >
      <h3
        id={titleId}
        className={`font-display text-2xl uppercase tracking-wide ${isSelected ? "text-gold" : "text-snow"}`}
      >
        {route.name}
      </h3>
      <div id={detailsId}>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-silver">
          {route.corridor} <span aria-hidden="true">/</span>{" "}
          <span className="text-gold">{route.corridorTag}</span>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-steel">{route.description}</p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-steel">{route.status}</p>
      </div>
    </div>
  );
};

const RoutesNetwork = () => {
  const [activeRouteId, setActiveRouteId] = useState(ROUTES[0].id);
  // The line only draws after a visitor selects, so static HTML shows it complete.
  const [hasSelected, setHasSelected] = useState(false);
  const reduce = useReducedMotion();
  const activeRoute = ROUTES.find((route) => route.id === activeRouteId);

  const selectRoute = (id) => {
    setActiveRouteId(id);
    setHasSelected(true);
  };

  return (
    <section
      id="routes"
      data-testid="routes-section"
      className="relative border-b border-silver/15 bg-carbon py-16 sm:py-24"
    >
      <div className="scene-wrap">
        <Reveal>
          <p className="type-label mb-4">Key Interstate Corridors</p>
          <h2 data-testid="routes-heading" className="type-scene max-w-5xl text-snow">
            Connecting Australia's Major Freight Hubs
          </h2>
          <p className="type-body mt-6 text-steel">
            Explore interstate freight corridors and discuss your pickup, destination and load
            requirements with our team. Availability and scheduling are confirmed for each enquiry.
          </p>
          <p
            data-testid="routes-corridors-callout"
            className="mt-6 max-w-[62ch] border-l-2 border-gold pl-4 text-sm text-silver"
          >
            <span className="font-bold uppercase tracking-wider text-snow">Direct Interstate Connections:</span>{" "}
            Hume, Pacific, Newell, and Sturt Highway corridors.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="border-t border-silver/20 lg:col-span-5">
            {ROUTES.map((route) => (
              <RouteOption
                key={route.id}
                route={route}
                isSelected={route.id === activeRouteId}
                onSelect={selectRoute}
              />
            ))}
          </div>

          <div data-testid="routes-visualizer" className="lg:sticky lg:top-28 lg:col-span-7">
            <RouteMap activeId={activeRouteId} draw={hasSelected && !reduce} />
            <p className="mt-4 text-sm text-snow" role="status">
              Selected corridor: {activeRoute.name}.
              {!ROUTE_LINKS[activeRouteId] && " No fixed line is shown for this option."}
            </p>
            <p className="mt-2 max-w-[62ch] text-xs leading-relaxed text-steel">
              Lines are indicative connections between cities, not road paths and not live vehicle
              locations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoutesNetwork;
