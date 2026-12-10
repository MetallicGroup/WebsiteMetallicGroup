import { createFileRoute } from "@tanstack/react-router";
import { LeadProvider } from "@/components/lead/LeadContext";
import { LeadForm } from "@/components/lead/LeadForm";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { Configurator } from "@/components/configurator/Configurator";

const TITLE = "Configurator gard metalic, preț pe loc | Metallic Group";
const DESC =
  "Alege modelul MX 15, MX 25, MX 60, varianta DUO sau gardul casetat MC 75 și MC 105, culoarea și dimensiunile. Vezi prețul pe loc și descarcă oferta PDF.";

export const Route = createFileRoute("/configurator")({
  component: () => (
    <LeadProvider>
      <div className="min-h-screen bg-background">
        <Nav solidMereu />
        <main id="continut">
          <header className="wrap pt-32 pb-12 sm:pt-40 sm:pb-16">
            <p className="eyebrow">Configurator</p>
            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h1 className="title-xl lg:col-span-8">
                Configurează-ți gardul și vezi <em className="text-gold">prețul pe loc</em>
              </h1>
              <p className="lead lg:col-span-4">
                Alegi modelul, grosimea, culoarea și dimensiunile. La final descarci oferta PDF sau ne-o
                trimiți pe WhatsApp.
              </p>
            </div>
          </header>
          <Configurator />
        </main>
        <Footer />
        <LeadForm />
      </div>
    </LeadProvider>
  ),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/configurator" },
    ],
    links: [{ rel: "canonical", href: "/configurator" }],
  }),
});
