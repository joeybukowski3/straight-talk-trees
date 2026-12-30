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
export const CHINA_GROVE_PATH = "/china-grove-tree-service";
export const CONCORD_PATH = "/concord-tree-service";
export const KANNAPOLIS_PATH = "/kannapolis-tree-service";
export const HARRISBURG_PATH = "/harrisburg-tree-service";
export const HUNTERSVILLE_PATH = "/huntersville-tree-service";
export const MOORESVILLE_PATH = "/mooresville-tree-service";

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

export const CHINA_GROVE_COMMUNITIES = [
  "China Grove",
  "Landis",
  "Kannapolis",
  "Rockwell",
  "Faith",
  "Salisbury",
  "Mount Ulla",
  "Concord",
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

export const HARRISBURG_COMMUNITIES = [
  "Harrisburg",
  "Concord",
  "Midland",
  "Mint Hill",
  "University City",
  "Locust",
] as const;

export const HUNTERSVILLE_COMMUNITIES = [
  "Huntersville",
  "Cornelius",
  "Davidson",
  "Mooresville",
  "University City",
  "Charlotte",
] as const;

export const MOORESVILLE_COMMUNITIES = [
  "Mooresville",
  "Troutman",
  "Davidson",
  "Cornelius",
  "Huntersville",
  "Mount Ulla",
] as const;

export const CITY_MARKETS = {
  chinaGrove: {
    path: CHINA_GROVE_PATH,
    place: "China Grove",
    title: "Tree Service in China Grove, NC | Bukowski Tree Company",
    description:
      "Tree removal, trimming, stump grinding, storm cleanup, and emergency tree service in China Grove, Landis, Rockwell, and southern Rowan County.",
    breadcrumbLabel: "China Grove Tree Service",
    eyebrow: "China Grove, NC · Bukowski Tree Company",
    h1: "Tree Service in China Grove, NC",
    heroIntro:
      "China Grove is our home base. Call for tree removal, trimming, storm cleanup, stump grinding, and 24/7 emergencies in town and in nearby Landis, Kannapolis, and Rockwell.",
    workHeading: "Tree work for China Grove and southern Rowan County",
    workIntro:
      "China Grove properties range from in-town yards to larger rural lots. An in-town removal often means working around a house, fence, or driveway, while a rural lot may need several trees, brush, or a fence line cleared at once. Tell us what you see and where the tree is, and Bukowski Tree Company will review access, explain the options, and confirm pricing before any work is scheduled.",
    communities: CHINA_GROVE_COMMUNITIES,
  },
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
  harrisburg: {
    path: HARRISBURG_PATH,
    place: "Harrisburg",
    title: "Tree Service in Harrisburg, NC | Bukowski Tree Company",
    description:
      "Tree removal, emergency tree service, trimming, stump grinding, storm cleanup, and land clearing in Harrisburg, Concord, Midland, Mint Hill, and nearby Cabarrus County communities.",
    breadcrumbLabel: "Harrisburg Tree Service",
    eyebrow: "Harrisburg, NC · Bukowski Tree Company",
    h1: "Tree Service in Harrisburg, NC",
    heroIntro:
      "Locally owned tree removal, trimming, storm cleanup, stump grinding, and 24/7 emergency calls for Harrisburg — plus Concord, Midland, and the Mint Hill and University City edge of Charlotte.",
    workHeading: "Tree work for Harrisburg-area properties",
    workIntro:
      "Harrisburg mixes established neighborhoods with mature hardwoods, newer subdivisions where builder-planted and leftover trees crowd homes, and wooded lots along the Rocky River side of town. Common needs include removing dead or leaning trees near houses, trimming limbs off roofs and fences, storm cleanup, and stump grinding. Bukowski Tree Company offers free consultations and a clear scope before the job starts.",
    communities: HARRISBURG_COMMUNITIES,
  },
  huntersville: {
    path: HUNTERSVILLE_PATH,
    place: "Huntersville",
    title: "Tree Service in Huntersville, NC | Bukowski Tree Company",
    description:
      "Tree removal, emergency tree service, trimming, stump grinding, storm cleanup, and land clearing in Huntersville, Cornelius, Davidson, and north Mecklenburg County.",
    breadcrumbLabel: "Huntersville Tree Service",
    eyebrow: "Huntersville, NC · Bukowski Tree Company",
    h1: "Tree Service in Huntersville, NC",
    heroIntro:
      "Tree removal, trimming, storm cleanup, stump grinding, and 24/7 emergency calls for Huntersville and the north Mecklenburg towns around Lake Norman — including Cornelius and Davidson.",
    workHeading: "Tree work for Huntersville and north Mecklenburg properties",
    workIntro:
      "Huntersville properties range from wooded lots near Lake Norman to newer neighborhoods where tall pines and mature oaks sit close to homes, decks, and driveways. Common needs include removals in tight spaces, limbs over roofs, storm-damaged trees, and stump grinding after a removal. Bukowski Tree Company reviews access and the trees involved, then recommends a straightforward scope with a free consultation.",
    communities: HUNTERSVILLE_COMMUNITIES,
  },
  mooresville: {
    path: MOORESVILLE_PATH,
    place: "Mooresville",
    title: "Tree Service in Mooresville, NC | Bukowski Tree Company",
    description:
      "Tree removal, emergency tree service, trimming, stump grinding, storm cleanup, and land clearing in Mooresville, Troutman, Davidson, and southern Iredell County.",
    breadcrumbLabel: "Mooresville Tree Service",
    eyebrow: "Mooresville, NC · Bukowski Tree Company",
    h1: "Tree Service in Mooresville, NC",
    heroIntro:
      "Tree removal, trimming, storm cleanup, stump grinding, and 24/7 emergency calls for Mooresville and southern Iredell County — including Troutman and the Lake Norman area.",
    workHeading: "Tree work for Mooresville and Lake Norman properties",
    workIntro:
      "Mooresville properties include lakefront and wooded lots, older in-town neighborhoods, and larger acreage toward Troutman and Mount Ulla. Common needs include dead or leaning trees near homes, limbs over roofs and docks, storm cleanup, and clearing overgrown lots. Bukowski Tree Company offers free consultations and pricing based on the actual job, access, and travel.",
    communities: MOORESVILLE_COMMUNITIES,
  },
} as const satisfies Record<string, CityMarket>;
