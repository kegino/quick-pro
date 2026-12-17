import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, ShieldCheck, Tv, Film, Trophy, Headphones, Sparkles, ArrowRight } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "Quick Pro — IPTV Estável para Uso Intensivo em 4K";
const DESCRIPTION =
  "Quick Pro é a assinatura para quem usa IPTV o dia todo: servidores com redundância, 2 telas em 4K e suporte prioritário. Teste grátis de 4h.";

const BENEFITS = [
  { icon: Zap, title: "Estabilidade de horário nobre", desc: "Capacidade reservada para os picos de audiência, quando o jogo decisivo junta todo mundo online." },
  { icon: Tv, title: "Grade monitorada", desc: "Canais conferidos continuamente e substituídos na hora se alguma fonte sair do ar." },
  { icon: Film, title: "Catálogo sob demanda sólido", desc: "Biblioteca de filmes e séries hospedada com redundância, para a maratona não parar no meio." },
  { icon: Trophy, title: "Eventos sem queda", desc: "Final de campeonato, UFC e Fórmula 1 com rota de contingência automática se um servidor oscilar." },
  { icon: ShieldCheck, title: "Conta protegida", desc: "Acesso vinculado aos seus aparelhos e renovação registrada, sem risco de perder o histórico." },
  { icon: Headphones, title: "Suporte prioritário", desc: "Quem assina o Pro entra na frente da fila do WhatsApp e fala com técnico, não com robô." },
];

const STEPS = [
  { n: "01", title: "Defina o período", desc: "Uso intenso pede prazo longo: o anual trava o preço e evita renovação todo mês." },
  { n: "02", title: "Ativação acompanhada", desc: "Configuramos suas 2 telas com você e testamos os canais principais antes de encerrar." },
  { n: "03", title: "Uso contínuo", desc: "Aviso antes do vencimento e renovação sem trocar login, favoritos ou aparelhos." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Quick Pro — IPTV Premium",
            category: "Streaming IPTV",
            brand: { "@type": "Brand", name: "Quick Pro" },
            description: DESCRIPTION,
            image: `${SITE_URL}/og-image.webp`,
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BRL",
              lowPrice: "35",
              highPrice: "300",
              offerCount: PLANS.length,
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
              offers: PLANS.map((p) => ({
                "@type": "Offer",
                name: `Quick Pro ${p.name}`,
                price: p.price.replace(/[^\d]/g, ""),
                priceCurrency: "BRL",
                url: `${SITE_URL}/planos`,
                availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Últimos artigos do blog Quick Pro",
          itemListElement: POSTS.slice(0, 6).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  return (
    <>
      <Hero />

      {/* Benefits */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Padrão profissional"
            title={<>Para quem não aceita <span className="gradient-text">queda de sinal</span></>}
            description="Redundância de servidores, grade monitorada e suporte prioritário: estrutura pensada para uso pesado, todos os dias."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/30">
                <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="planos" className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Assinatura Pro"
            title="Invista no período que compensa"
            description="R$35 no mensal para conhecer, R$300 no anual para esquecer a renovação: 2 telas e 4K em qualquer escolha."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/planos" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Analisar os períodos Pro <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Implantação assistida"
            title="Entrada profissional em três etapas"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="relative glass-card rounded-2xl p-7">
                <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <div className="glass-card rounded-3xl overflow-hidden relative p-10 sm:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                Valide a estabilidade com <span className="gradient-text">4h grátis</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Use o teste justamente no horário de pico, com as 2 telas ligadas, e meça a constância do sinal.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton keyword="Teste Grátis Quick Pro" label="Testar em horário de pico" variant="whatsapp" size="lg" />
                <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura Quick Pro" label="Assinar o Quick Pro" variant="primary" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas de uso intenso"
            title="Perguntas de quem usa todo dia"
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Precisa de uma resposta técnica?{" "}
              <Link to="/faq" className="text-primary hover:underline">Consulte o FAQ Pro</Link> ou{" "}
              <Link to="/contato" className="text-primary hover:underline">fale com um técnico</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
