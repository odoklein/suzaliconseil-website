import RootDocument from "@/components/layout/RootDocument";
import { frRootMetadata } from "@/lib/root-metadata";

export const metadata = frRootMetadata;

export default function RootLayout({ children }) {
  return <RootDocument locale="fr">{children}</RootDocument>;
}
