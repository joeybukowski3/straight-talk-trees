import { createFileRoute } from "@tanstack/react-router";
import { CityServicePage, cityPageHead } from "@/components/site/CityServicePage";
import { CITY_MARKETS } from "@/lib/charlotte-market";

const MARKET = CITY_MARKETS.charlotte;

export const Route = createFileRoute("/charlotte-tree-service")({
  head: () => cityPageHead(MARKET),
  component: CharlotteTreeServicePage,
});

function CharlotteTreeServicePage() {
  return <CityServicePage market={MARKET} />;
}
