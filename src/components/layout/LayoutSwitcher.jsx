"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";
import dynamic from "next/dynamic";

// Bulle de chat chargée après la page : aucun impact sur le premier affichage.
const ChatWidget = dynamic(() => import("../chat/ChatWidget"), { ssr: false });

export default function LayoutSwitcher({ children, services, year }) {
  const pathname = usePathname();
  const isPortal = pathname?.startsWith("/portal");
  // L'admin a son propre cadre (menu latéral) : ni menu du site, ni pied de page, ni bulle de chat.
  const isAdmin = pathname?.startsWith("/admin");

  if (isPortal || isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <SmoothScroll />
      <Navbar services={services} />
      <main id="main" className="min-h-[100dvh] pt-[72px]">
        {children}
      </main>
      <Footer year={year} />
      <ChatWidget />
    </>
  );
}
