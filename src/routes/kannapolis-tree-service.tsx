import { createFileRoute } from "@tanstack/react-router";
import { CityServicePage, cityPageHead } from "@/components/site/CityServicePage";
import { CITY_MARKETS } from "@/lib/charlotte-market";

const MARKET = CITY_MARKETS.kannapolis;

export const Route = createFileRoute("/kannapolis-tree-service")({
  head: () => cityPageHead(MARKET),
  component: KannapolisTreeServicePage,
});

function KannapolisTreeServicePage() {
  return <CityServicePage market={MARKET} />;
}
