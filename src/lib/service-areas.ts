export type ServiceArea = {
  name: string;
  counties: readonly string[];
  zipCodes: readonly string[];
};

export type ServiceAreaZip = {
  zipCode: string;
  communities: readonly string[];
  counties: readonly string[];
  group: string;
};

/**
 * Geographic center: between Concord and Kannapolis, North Carolina
 * (approx. 35.445, -80.600). The site does not publish a street address
 * (service-area business).
 *
 * Core area: Concord, Kannapolis, and nearby Cabarrus/Rowan communities.
 * Extended area: Charlotte, Lake Norman, Union County, Salisbury, and Stanly
 * County, roughly 40 miles out. ZIP/city pairs follow USPS city names;
 * PO-box-only ZIPs are excluded. Re-verify against the USPS ZIP Code Lookup
 * when adding entries.
 */
export const SERVICE_AREAS = [
  { name: "Albemarle", counties: ["Stanly"], zipCodes: ["28001"] },
  {
    name: "Charlotte",
    counties: ["Mecklenburg"],
    zipCodes: [
      "28202",
      "28203",
      "28204",
      "28205",
      "28206",
      "28207",
      "28208",
      "28209",
      "28210",
      "28211",
      "28212",
      "28213",
      "28214",
      "28215",
      "28216",
      "28217",
      "28226",
      "28227",
      "28262",
      "28269",
      "28270",
      "28273",
      "28277",
      "28278",
    ],
  },
  { name: "China Grove", counties: ["Rowan"], zipCodes: ["28023"] },
  { name: "Cleveland", counties: ["Rowan"], zipCodes: ["27013"] },
  { name: "Concord", counties: ["Cabarrus"], zipCodes: ["28025", "28027"] },
  { name: "Cornelius", counties: ["Mecklenburg"], zipCodes: ["28031"] },
  { name: "Davidson", counties: ["Mecklenburg", "Iredell"], zipCodes: ["28036"] },
  { name: "Faith", counties: ["Rowan"], zipCodes: ["28041"] },
  { name: "Gold Hill", counties: ["Rowan"], zipCodes: ["28071"] },
  { name: "Granite Quarry", counties: ["Rowan"], zipCodes: ["28072"] },
  { name: "Harrisburg", counties: ["Cabarrus"], zipCodes: ["28075"] },
  { name: "Huntersville", counties: ["Mecklenburg"], zipCodes: ["28078"] },
  { name: "Indian Trail", counties: ["Union"], zipCodes: ["28079"] },
  { name: "Kannapolis", counties: ["Cabarrus", "Rowan"], zipCodes: ["28081", "28083"] },
  { name: "Landis", counties: ["Rowan"], zipCodes: ["28088"] },
  { name: "Locust", counties: ["Stanly", "Cabarrus"], zipCodes: ["28097"] },
  { name: "Matthews", counties: ["Mecklenburg", "Union"], zipCodes: ["28104", "28105"] },
  { name: "Midland", counties: ["Cabarrus"], zipCodes: ["28107"] },
  { name: "Mint Hill", counties: ["Mecklenburg", "Union"], zipCodes: ["28227"] },
  { name: "Monroe", counties: ["Union"], zipCodes: ["28110", "28112"] },
  { name: "Mooresville", counties: ["Iredell"], zipCodes: ["28115", "28117"] },
  { name: "Mount Pleasant", counties: ["Cabarrus"], zipCodes: ["28124"] },
  { name: "Mount Ulla", counties: ["Rowan"], zipCodes: ["28125"] },
  { name: "Pineville", counties: ["Mecklenburg"], zipCodes: ["28134"] },
  { name: "Rockwell", counties: ["Rowan"], zipCodes: ["28138"] },
  { name: "Salisbury", counties: ["Rowan"], zipCodes: ["28144", "28146", "28147"] },
  { name: "Stallings", counties: ["Union", "Mecklenburg"], zipCodes: ["28104"] },
  { name: "Stanfield", counties: ["Stanly"], zipCodes: ["28163"] },
  { name: "Troutman", counties: ["Iredell"], zipCodes: ["28166"] },
  { name: "University City", counties: ["Mecklenburg"], zipCodes: ["28262"] },
] as const satisfies readonly ServiceArea[];

export const LOCAL_FOCUS_NAMES = [
  "Concord",
  "Kannapolis",
  "Harrisburg",
  "Midland",
  "Mount Pleasant",
  "China Grove",
  "Landis",
  "Locust",
] as const;

export const SERVICE_AREA_ZIPS: readonly ServiceAreaZip[] = Array.from(
  SERVICE_AREAS.reduce((byZip, area) => {
    for (const zipCode of area.zipCodes) {
      const entry = byZip.get(zipCode) ?? {
        communities: new Set<string>(),
        counties: new Set<string>(),
      };
      entry.communities.add(area.name);
      area.counties.forEach((county) => entry.counties.add(county));
      byZip.set(zipCode, entry);
    }
    return byZip;
  }, new Map<string, { communities: Set<string>; counties: Set<string> }>()),
  ([zipCode, entry]) => ({
    zipCode,
    communities: Array.from(entry.communities).sort((a, b) => a.localeCompare(b)),
    counties: Array.from(entry.counties).sort((a, b) => a.localeCompare(b)),
    group: `${zipCode.slice(0, 3)}xx`,
  }),
).sort((a, b) => Number(a.zipCode) - Number(b.zipCode));

export const ZIP_GROUPS = Array.from(new Set(SERVICE_AREA_ZIPS.map(({ group }) => group))).sort();

// Concord, Kannapolis, Harrisburg, China Grove, and Landis all use 280xx ZIPs.
export const DEFAULT_ZIP_GROUP = "280xx";

export const SERVICE_AREA_COUNTIES = Array.from(
  new Set(SERVICE_AREAS.flatMap(({ counties }) => counties)),
).sort((a, b) => a.localeCompare(b));
