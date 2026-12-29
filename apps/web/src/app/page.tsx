import { getCatalogue } from "@/lib/catalogue";
import Storefront from "@/features/shop/storefront";
export const dynamic = "force-dynamic";
export default async function Home() {
  return <Storefront catalogue={await getCatalogue()} />;
}

