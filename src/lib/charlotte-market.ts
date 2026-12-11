export type CityMarket = {
  /** Route path, e.g. "/concord-tree-service". */
  path: string;
  /** Short place label used in headings, e.g. "Concord". */
  place: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  heroIntro: string;
  workHeading: string;
  workIntro: string;
  communities: readonly string[];
};

export const CHARLOTTE_HUB_PATH = "/charlotte-tree-service";
export const CONCORD_PATH = "/concord-tree-service";
export const KANNAPOLIS_PATH = "/kannapolis-tree-service";

export const CHARLOTTE_COMMUNITIES = [
  "Charlotte",
  "University City",
  "Huntersville",
  "Cornelius",
  "Mint Hill",
  "Matthews",
  "Pineville",
  "Indian Trail",
  "Harrisburg",
  "Concord",
  "Belmont",
  "Fort Mill",
] as const;

export const CONCORD_COMMUNITIES = [
  "Concord",
  "Harrisburg",
  "Midland",
  "Mount Pleasant",
  "Locust",
  "Kannapolis",
  "University City",
  "Mint Hill",
] as const;

export const KANNAPOLIS_COMMUNITIES = [
  "Kannapolis",
  "China Grove",
  "Landis",
  "Concord",
  "Salisbury",
  "Rockwell",
  "Mooresville",
  "Davidson",
] as const;

export const CITY_MARKETS = {
  charlotte: {
    path: CHARLOTTE_HUB_PATH,
    place: "Charlotte",
    title: "Tree Service in Charlotte, NC | Bukowski Tree Company",
    description:
      "Tree removal, emergency tree service, trimming, storm cleanup, and land clearing for Charlotte, University City, Huntersville, Mint Hill, Matthews, and nearby communities.",
    breadcrumbLabel: "Charlotte Tree Service",
    eyebrow: "Charlotte, NC · Bukowski Tree Company",
    h1: "Tree Service in Charlotte, NC",
    heroIntro:
      "Tree removal, emergency tree service, trimming, storm cleanup, and land clearing for Charlotte and nearby communities — including University City, Huntersville, Mint Hill, and Matthews.",
    workHeading: "Tree work for Charlotte-area properties",
    workIntro:
      "Charlotte-area properties deal with mature oaks and pines, summer thunderstorms, ice storms, saturated clay soil, and lot clearing tied to growth and development. Bukowski Tree Company handles the urgent conditions and the planned work — then recommends a scope based on what is visible, how the property is accessed, and an onsite review when needed.",
    communities: CHARLOTTE_COMMUNITIES,
  },
  concord: {
    path: CONCORD_PATH,
    place: "Concord",
    title: "Tree Service in Concord, NC | Bukowski Tree Company",
    description:
      "Tree removal, emergency tree service, trimming, stump grinding, storm cleanup, and land clearing in Concord, Harrisburg, Midland, Mount Pleasant, and greater Cabarrus County.",
    breadcrumbLabel: "Concord Tree Service",
    eyebrow: "Concord, NC · Bukowski Tree Company",
    h1: "Tree Service in Concord, NC",
    heroIntro:
      "Locally owned tree removal, trimming, storm cleanup, stump grinding, and 24/7 emergency calls for Concord and Cabarrus County — including Harrisburg, Midland, and Mount Pleasant.",
    workHeading: "Tree work for Concord and Cabarrus County properties",
    workIntro:
      "From established neighborhoods near downtown Concord to newer subdivisions in Harrisburg and wooded lots toward Mount Pleasant, Cabarrus County properties deal with mature hardwoods, tall pines near homes, storm damage, and lot clearing for new construction. Bukowski Tree Company handles urgent calls and planned work, with a clear scope and free consultation before the job.",
    communities: CONCORD_COMMUNITIES,
  },
  kannapolis: {
    path: KANNAPOLIS_PATH,
    place: "Kannapolis",
    title: "Tree Service in Kannapolis, NC | Bukowski Tree Company",
    description:
      "Tree removal, emergency tree service, trimming, stump grinding, storm cleanup, and land clearing in Kannapolis, China Grove, Landis, and southern Rowan County.",
    breadcrumbLabel: "Kannapolis Tree Service",
    eyebrow: "Kannapolis, NC · Bukowski Tree Company",
    h1: "Tree Service in Kannapolis, NC",
    heroIntro:
      "Locally owned tree removal, trimming, storm cleanup, stump grinding, and 24/7 emergency calls for Kannapolis — plus China Grove, Landis, and nearby Rowan and Cabarrus communities.",
    workHeading: "Tree work for Kannapolis-area properties",
    workIntro:
      "Kannapolis homes range from older mill-village lots with large, aging trees to newer neighborhoods and rural acreage toward China Grove and Landis. Common needs include dead or leaning trees near houses, limbs over roofs and power drops, storm cleanup, and clearing overgrown lots. Bukowski Tree Company offers free consultations and straightforward pricing based on the actual job.",
    communities: KANNAPOLIS_COMMUNITIES,
  },
} as const satisfies Record<string, CityMarket>;
