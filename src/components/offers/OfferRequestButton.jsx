"use client";

import { useCallback, useState } from "react";
import { ArrowRight } from "lucide-react";
import LeadModal from "./LeadModal";

/*
 * A button that opens the offer request form (LeadModal) in place, so a
 * visitor who clicks "Démarrer" lands on the form instead of another page.
 * Used by server components (home Pricing) that cannot hold modal state.
 */
export default function OfferRequestButton({ offer, label, className }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        {label}
        <ArrowRight size={16} aria-hidden="true" className="shrink-0 transition-transform group-hover/btn:translate-x-1" />
      </button>
      <LeadModal offer={offer} isOpen={isOpen} onClose={close} />
    </>
  );
}
