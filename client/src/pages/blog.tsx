import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { Link } from "wouter";

const blogPosts = [
  {
    href: "/ce-tip-de-gard-sa-aleg/",
    title: "Ce tip de gard metalic ți se potrivește?",
    category: "Ghid garduri metalice",
    readingTime: "5 min",
    excerpt:
      "Comparăm tipurile principale de garduri metalice și îți arătăm când are sens să mergi pe jaluzea, casetat sau combinații.",
  },
  {
    href: "/cat-costa-gard-metalic-2026/",
    title: "Cât costă un gard metalic în 2026?",
    category: "Prețuri & bugete",
    readingTime: "7 min",
    excerpt:
      "Explicăm factorii care influențează prețul unui gard metalic și cum să citești corect o ofertă, linie cu linie.",
  },
  {
    href: "/gard-metalic-vs-lemn/",
    title: "Gard metalic vs gard de lemn",
    category: "Comparative",
    readingTime: "4 min",
    excerpt:
      "Avantaje și dezavantaje pentru gardurile metalice comparativ cu lemnul: întreținere, rezistență, intimitate și costuri.",
  },
  {
    href: "/greseli-montaj-gard-metalic/",
    title: "Greșeli frecvente la montajul unui gard metalic",
    category: "Montaj & execuție",
    readingTime: "6 min",
    excerpt:
      "Ce am văzut pe șantiere în ultimii ani și cum poți evita problemele încă din faza de proiectare și montaj.",
  },
];

export default function Blog() {
  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />

      <main className="pt-28 pb-16 bg-mg-black">
        <section className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-mg-yellow mb-3">
              Blog Metallic Group
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-mg-yellow mb-4">
              Sfaturi practice despre garduri metalice și acoperișuri
            </h1>
            <p className="text-gray-300 text-lg max-w-3xl">
              Aici adunăm articole explicate pe înțelesul tuturor: cum alegi
              modelul de gard, cum estimezi corect costurile și ce trebuie să
              știi înainte de montaj.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid md:grid-cols-2 gap-6 md:gap-8"
          >
            {blogPosts.map((post) => (
              <article
                key={post.href}
                className="bg-mg-gray/70 border border-mg-yellow/25 rounded-2xl p-6 md:p-7 flex flex-col justify-between hover:border-mg-yellow hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(230,178,0,0.3)] transition-all duration-300"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mg-yellow/80">
                    {post.category}
                  </p>
                  <h2 className="text-xl md:text-2xl font-bold text-white">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-300">{post.excerpt}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <span className="text-xs text-gray-400">
                    Timp de citire: {post.readingTime}
                  </span>
                  <Link href={post.href}>
                    <EnhancedButton
                      variant="outline"
                      size="sm"
                      icon="fas fa-arrow-right"
                    >
                      Citește articolul
                    </EnhancedButton>
                  </Link>
                </div>
              </article>
            ))}
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 md:mt-16 rounded-2xl border border-mg-yellow/30 bg-gradient-to-r from-mg-gray via-mg-black to-mg-gray p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6"
          >
            <div className="flex-1 space-y-2">
              <h2 className="text-2xl font-bold text-mg-yellow">
                Vrei un articol dedicat proiectului tău?
              </h2>
              <p className="text-gray-300 text-sm md:text-base">
                Spune-ne câteva detalii despre teren, casă și buget, iar noi
                putem pregăti un ghid personalizat pe blog și o ofertă în
                aplicație.
              </p>
            </div>
            <a
              href="https://app.metallicgroup.ro/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <EnhancedButton
                variant="primary"
                size="md"
                icon="fas fa-pen-nib"
              >
                Trimite-ne proiectul tău
              </EnhancedButton>
            </a>
          </motion.section>
        </section>
      </main>

      <Footer />
    </div>
  );
}

