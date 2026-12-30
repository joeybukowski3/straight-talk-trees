import { createFileRoute } from "@tanstack/react-router";
import { CityServicePage, cityPageHead } from "@/components/site/CityServicePage";
import { CITY_MARKETS } from "@/lib/charlotte-market";

const MARKET = CITY_MARKETS.chinaGrove;

export const Route = createFileRoute("/china-grove-tree-service")({
  head: () => cityPageHead(MARKET),
  component: ChinaGroveTreeServicePage,
});

function ChinaGroveTreeServicePage() {
  return <CityServicePage market={MARKET} />;
}
