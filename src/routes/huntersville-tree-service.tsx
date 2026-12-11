import { createFileRoute } from "@tanstack/react-router";
import { CityServicePage, cityPageHead } from "@/components/site/CityServicePage";
import { CITY_MARKETS } from "@/lib/charlotte-market";

const MARKET = CITY_MARKETS.huntersville;

export const Route = createFileRoute("/huntersville-tree-service")({
  head: () => cityPageHead(MARKET),
  component: HuntersvilleTreeServicePage,
});

function HuntersvilleTreeServicePage() {
  return <CityServicePage market={MARKET} />;
}
