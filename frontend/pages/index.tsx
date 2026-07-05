import { MarketplaceHero } from "../components/MarketplaceHero";
import { FeaturedListings } from "../components/FeaturedListings";
import { MainLayout } from "../layouts/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      <MarketplaceHero />
      <FeaturedListings />
    </MainLayout>
  );
}
