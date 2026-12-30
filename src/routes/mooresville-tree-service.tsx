import { createFileRoute } from "@tanstack/react-router";
import { CityServicePage, cityPageHead } from "@/components/site/CityServicePage";
import { CITY_MARKETS } from "@/lib/charlotte-market";

const MARKET = CITY_MARKETS.mooresville;

export const Route = createFileRoute("/mooresville-tree-service")({
  head: () => cityPageHead(MARKET),
  component: MooresvilleTreeServicePage,
});

function MooresvilleTreeServicePage() {
  return <CityServicePage market={MARKET} />;
}
