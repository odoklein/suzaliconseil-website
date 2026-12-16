import { notFound } from "next/navigation";

// Toute URL /en/… sans page anglaise : vraie 404 en anglais (pas de repli sur une page française).
export default function MissingEnglishPage() {
  notFound();
}
