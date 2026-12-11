import { createFileRoute } from "@tanstack/react-router";
import { CityServicePage, cityPageHead } from "@/components/site/CityServicePage";
import { CITY_MARKETS } from "@/lib/charlotte-market";

const MARKET = CITY_MARKETS.harrisburg;

export const Route = createFileRoute("/harrisburg-tree-service")({
  head: () => cityPageHead(MARKET),
  component: HarrisburgTreeServicePage,
});

function HarrisburgTreeServicePage() {
  return <CityServicePage market={MARKET} />;
}
