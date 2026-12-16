import RootDocument from "@/components/layout/RootDocument";
import { enRootMetadata } from "@/lib/root-metadata";

// Layout racine des pages anglaises (/en/…) : <html lang="en"> dans le HTML statique.
export const metadata = enRootMetadata;

export default function EnglishRootLayout({ children }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
