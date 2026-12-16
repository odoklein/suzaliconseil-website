"use client";

import Link from "next/link";
import { ArrowLeft, Home, BookOpen, Briefcase, Mail } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";

// Aussi la 404 des pages anglaises (src/app/(en)/en/not-found.jsx) : textes et liens selon la langue.
const COPY = {
  fr: {
    title: "Oups ! Page introuvable.",
    intro: (
      <>
        Il semble que l&apos;URL soit incorrecte ou que la page ait été déplacée.
        Ne vous inquiétez pas, voici quelques liens utiles pour retrouver votre chemin :
      </>
    ),
    home: { href: "/", label: "Accueil" },
    services: { href: "/services", label: "Services" },
    articles: { href: "/actualites", label: "Actualités" },
    contact: { href: "/contact", label: "Contact" },
    back: "Retour à la page précédente",
  },
  en: {
    title: "Sorry, this page can't be found.",
    intro: (
      <>
        The URL may be wrong or the page may have moved.
        Here are a few useful links to find your way:
      </>
    ),
    home: { href: "/en", label: "Home" },
    services: { href: "/en/services", label: "Services" },
    articles: { href: "/actualites", label: "Insights (in French)" },
    contact: { href: "/en/contact", label: "Contact" },
    back: "Back to the previous page",
  },
};

export default function NotFound() {
  const t = pick(COPY, useLocale());
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#F6F7F4] px-4 py-24">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#0D332B]/5 text-[#0D332B]">
          <span className="text-4xl font-extrabold">404</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-[#0D332B] mb-6">
          {t.title}
        </h1>
        
        <p className="text-lg text-gray-600 mb-12 max-w-xl mx-auto">
          {t.intro}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Link 
            href={t.home.href}
            className="flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#FF6A3D] transition-all group"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF6A3D]/10 text-gray-500 group-hover:text-[#FF6A3D] transition-colors">
              <Home size={24} />
            </div>
            <span className="font-bold text-[#0D332B]">{t.home.label}</span>
          </Link>
          
          <Link 
            href={t.services.href}
            className="flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#FF6A3D] transition-all group"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF6A3D]/10 text-gray-500 group-hover:text-[#FF6A3D] transition-colors">
              <Briefcase size={24} />
            </div>
            <span className="font-bold text-[#0D332B]">{t.services.label}</span>
          </Link>

          <Link 
            href={t.articles.href}
            className="flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#FF6A3D] transition-all group"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF6A3D]/10 text-gray-500 group-hover:text-[#FF6A3D] transition-colors">
              <BookOpen size={24} />
            </div>
            <span className="font-bold text-[#0D332B]">{t.articles.label}</span>
          </Link>

          <Link 
            href={t.contact.href}
            className="flex flex-col items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#FF6A3D] transition-all group"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FF6A3D]/10 text-gray-500 group-hover:text-[#FF6A3D] transition-colors">
              <Mail size={24} />
            </div>
            <span className="font-bold text-[#0D332B]">{t.contact.label}</span>
          </Link>
        </div>

        <button 
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 text-[#FF6A3D] font-bold hover:gap-3 transition-all"
        >
          <ArrowLeft size={20} />
          {t.back}
        </button>
      </div>
    </div>
  );
}
