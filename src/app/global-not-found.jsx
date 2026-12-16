// URL sans aucune route (ex. /nope) : Next.js sert cette page, car le site a
// deux layouts racine, (fr) et (en). Même rendu que l'ancienne 404 française.
// Les URL /en/… inconnues ont leur 404 anglaise (src/app/(en)/en/[...missing]).
import RootDocument from "@/components/layout/RootDocument";
import NotFound from "@/app/(fr)/not-found";
import { frRootMetadata } from "@/lib/root-metadata";

export const metadata = frRootMetadata;

export default function GlobalNotFound() {
  return (
    <RootDocument locale="fr">
      <NotFound />
    </RootDocument>
  );
}
