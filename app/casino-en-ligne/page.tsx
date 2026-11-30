import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";
import CasinoCard from "../components/CasinoCard";
import Newsletter from "../components/Newsletter";
import { casinos } from "../data/casinos";

// Index of /casino-en-ligne/: the header, footer and home page all link here (and the sitemap lists it),
// but only the /casino-en-ligne/[slug]/ reviews existed, so the folder answered 403 (2026-11-30).
export const metadata: Metadata = {
  title: "Meilleurs Casinos en Ligne — Avis & Comparatif des Bonus",
  description:
    "Comparatif des meilleurs casinos en ligne : bonus de bienvenue, conditions de mise, licences et moyens de paiement. Nos avis détaillés pour choisir en connaissance de cause.",
  alternates: { canonical: "https://jouerenligne.eu/casino-en-ligne/" },
};

const ranked = [...casinos].sort((a, b) => b.rating - a.rating);

export default function CasinoIndexPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <Breadcrumb items={[{ label: "Meilleurs casinos" }]} />

      <header className="mb-12">
        <h1 className="text-4xl font-bold text-text mb-4">
          Meilleurs Casinos en Ligne — Avis &amp; Comparatif
        </h1>
        <p className="text-lg text-text-light max-w-3xl">
          Nous avons testé et comparé {casinos.length} casinos en ligne : bonus de bienvenue, conditions de mise,
          licence, moyens de paiement et qualité du service. Consultez nos avis détaillés pour choisir la
          plateforme qui vous convient.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
        {ranked.map((casino) => (
          <CasinoCard key={casino.slug} casino={casino} />
        ))}
      </section>

      <section id="comparatif" className="mb-16 scroll-mt-24">
        <h2 className="text-2xl font-bold text-text mb-6">Comparatif des casinos</h2>
        <div className="overflow-x-auto bg-surface border border-border rounded-2xl">
          <table className="w-full text-sm text-left">
            <thead className="text-text-light border-b border-border">
              <tr>
                <th className="px-4 py-3 font-semibold">Casino</th>
                <th className="px-4 py-3 font-semibold">Note</th>
                <th className="px-4 py-3 font-semibold">Bonus de bienvenue</th>
                <th className="px-4 py-3 font-semibold">Licence</th>
                <th className="px-4 py-3 font-semibold">Paiements</th>
                <th className="px-4 py-3 font-semibold"><span className="sr-only">Avis</span></th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((c) => (
                <tr key={c.slug} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-semibold text-text whitespace-nowrap">{c.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{c.rating}/5</td>
                  <td className="px-4 py-3">
                    {c.bonus}
                    <div className="text-xs text-text-light">{c.bonusDetails}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{c.license}</td>
                  <td className="px-4 py-3 text-text-light">{c.payments.slice(0, 4).join(", ")}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Link href={`/casino-en-ligne/${c.slug}/`} className="text-accent font-medium hover:underline">
                      Lire l&apos;avis
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-light mt-4">
          Jeu réservé aux personnes majeures (18+). Jouer comporte des risques : endettement, isolement, dépendance.
          Pour être aidé, appelez le 09 74 75 13 13 (appel non surtaxé).
        </p>
      </section>

      <Newsletter />
    </main>
  );
}
