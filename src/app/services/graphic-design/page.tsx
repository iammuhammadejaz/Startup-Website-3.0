import { ServiceView } from "@/components/ServiceView";
import { metadataFor, pageFor } from "@/lib/pages";

const page = pageFor("Graphic design");

export const metadata = metadataFor(page);

export default function Page() {
  return <ServiceView page={page} />;
}
