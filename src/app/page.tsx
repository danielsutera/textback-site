import { headers } from "next/headers";
import { getNiche } from "@/lib/niches";
import Landing from "@/components/Landing";

export default async function Home() {
  const headersList = await headers();
  const host = headersList.get("host") || "textback.live";
  const niche = getNiche(host);

  return <Landing niche={niche} />;
}
