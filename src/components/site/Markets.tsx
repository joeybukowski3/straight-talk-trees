import { CITY_MARKETS } from "@/lib/charlotte-market";

const linkClass =
  "mt-5 inline-flex min-h-11 items-center font-semibold text-[color:var(--forest)] underline decoration-[color:var(--amber-cta)] decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--forest)]";

const MARKET_CARDS = [
  {
    market: CITY_MARKETS.chinaGrove,
    blurb:
      "Home base. Removal, trimming, stump grinding, and emergency calls for China Grove, Landis, Rockwell, and southern Rowan County.",
  },
  {
    market: CITY_MARKETS.kannapolis,
    blurb:
      "Fast scheduling for Kannapolis, China Grove, Landis, and nearby Rowan and Cabarrus communities.",
  },
  {
    market: CITY_MARKETS.concord,
    blurb:
      "Removal, trimming, stump grinding, and emergency calls across Concord, Harrisburg, Midland, and Mount Pleasant.",
  },
  {
    market: CITY_MARKETS.charlotte,
    blurb:
      "Tree work for Charlotte, University City, Huntersville, Mint Hill, Matthews, and nearby communities.",
  },
] as const;

export function Markets() {
  return (
    <section className="border-y border-[color:var(--border)] bg-white">
      <div className="section-shell section-pad">
        <p className="type-eyebrow text-[color:var(--forest)]">Where we work</p>
        <h2 className="type-h2 mt-2 max-w-[22ch] text-[color:var(--forest)]">
          China Grove, Kannapolis &amp; Greater Charlotte
        </h2>
        <p className="type-body mt-4 max-w-2xl text-[color:var(--foreground)]/85">
          Bukowski Tree Company takes residential and commercial tree work across Rowan, Cabarrus,
          and Mecklenburg counties. Availability depends on the property, requested work, access,
          and current scheduling.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MARKET_CARDS.map(({ market, blurb }) => (
            <article
              key={market.path}
              className="rounded-md border border-[color:var(--border)] bg-[color:var(--cream)] p-6"
            >
              <h3 className="font-display text-xl font-semibold text-[color:var(--forest)]">
                {market.place}
              </h3>
              <p className="mt-3 leading-7 text-[color:var(--foreground)]/80">{blurb}</p>
              <a href={market.path} className={linkClass}>
                {market.breadcrumbLabel}
              </a>
            </article>
          ))}
        </div>
        <a href="/service-areas" className={linkClass}>
          See all service areas and ZIP codes
        </a>
      </div>
    </section>
  );
}
