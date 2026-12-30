import { createFileRoute } from "@tanstack/react-router";
import { CityServicePage, cityPageHead } from "@/components/site/CityServicePage";
import { CITY_MARKETS } from "@/lib/charlotte-market";

const MARKET = CITY_MARKETS.concord;

export const Route = createFileRoute("/concord-tree-service")({
  head: () => cityPageHead(MARKET),
  component: ConcordTreeServicePage,
});

function ConcordTreeServicePage() {
  return <CityServicePage market={MARKET} />;
}
