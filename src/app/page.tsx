import Image from "next/image";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { LegalDiagnosticCalculator } from "@/components/LegalDiagnosticCalculator";
import { CorporateShieldCheck } from "@/components/CorporateShieldCheck";
import { ComplianceGuideLeadMagnet } from "@/components/ComplianceGuideLeadMagnet";
import { PartnersAndPrecedents } from "@/components/PartnersAndPrecedents";
import { SectorMarquee } from "@/components/SectorMarquee";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { FAQS, PROCESS_STEPS, SERVICES } from "@/data/b2b";
import { SITE } from "@/lib/site";

const COMPETITOR_COMPARISON = [
  {
    axis: "Estructura de honorarios",
    traditional: "Cobro por hora sin techo ni previsibilidad mensual",
    ours: "Iguala mensual cerrada en UF o precio fijo por proyecto",
  },
  {
    axis: "Responsable de tu cuenta",
    traditional: "Vende el socio y delega la operación a abogados juniors",
    ours: "Socio director asignado directamente a tu gerencia",
  },
  {
    axis: "Tiempo de respuesta",
    traditional: "3 a 5 días hábiles vía correos formales",
    ours: "SLA garantizado menor a 24 h hábiles + canal directo",
  },
  {
    axis: "Enfoque frente al SII y DT",
    traditional: "Reactivo: actúan cuando ya llegó la multa o demanda",
    ours: "Auditoría preventiva trimestral + cobertura Ley Karin y Ley 21.719",
  },
  {
    axis: "Litigios complejos fuera de plan",
    traditional: "Tarifa completa impredecible por etapa",
    ours: "30% de tarifa preferencial garantizada para clientes con iguala",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <Navbar ctaLabel="Solicitar diagnóstico" ctaHref="#contacto" />
      <main>
        {/* Hero Full-Bleed Editorial */}
        <section className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden border-b border-ghost bg-[#0b0d10]">
          <Image
            src="/images/hero-office.jpg"
            alt="Sala de directorio arquitectónica de Alvarado & Ríos con vista a la cordillera"
            fill
            priority
            sizes="100vw"
            className="hero-kenburns object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0b0d10]/92 via-[#0b0d10]/75 to-[#0b0d10]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/85 via-transparent to-[#0b0d10]/35"
          />

          <div className="shell relative z-10 flex flex-1 flex-col justify-center py-20 sm:py-24">
            <div className="max-w-3xl">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  Demo B2B · Studio Onyx
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/75">
                  {SITE.name} · {SITE.city}
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-white">
                Blindaje jurídico y tributario para directorios que no improvisan.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
                Estructuramos sociedades, defendemos tu posición ante el SII y cerramos brechas de Ley Karin y Ley
                21.719 con honorarios fijos en UF y atención directa de socios.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#blindaje"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-white px-6 text-sm font-semibold text-[#0b0d10] transition-opacity hover:opacity-90"
                >
                  Evaluar blindaje en 60 seg <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE.whatsappHref("Hola, quiero coordinar un diagnóstico jurídico-tributario confidencial.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center border border-white/30 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Hablar con un socio por WhatsApp →
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-[#0b0d10]/70 backdrop-blur-md">
            <div className="shell grid grid-cols-2 gap-6 py-5 lg:grid-cols-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">Iguala cerrada en UF</p>
                <p className="mt-0.5 text-xs text-white/65">Sin facturación impredecible por hora</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">SLA &lt; 24 h hábiles</p>
                <p className="mt-0.5 text-xs text-white/65">Respuesta directa a gerencia y socios</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Socio director asignado</p>
                <p className="mt-0.5 text-xs text-white/65">Sin derivación ciega a abogados juniors</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">SII · Ley Karin · 21.719</p>
                <p className="mt-0.5 text-xs text-white/65">Auditoría preventiva trimestral</p>
              </div>
            </div>
            <div className="flex justify-center pb-3">
              <a
                href="#servicios"
                className="flex flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-white/55 transition-colors hover:text-white"
              >
                <span>Scroll</span>
                <span className="h-5 w-px bg-white/35" />
              </a>
            </div>
          </div>
        </section>

        {/* Banner deslizante sutil */}
        <SectorMarquee />

        {/* Servicios */}
        <section id="servicios" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Áreas de práctica"
              title="Respaldo legal diseñado para decisiones de gerencia"
              description="Tres pilares críticos para proteger patrimonio, reducir contingencias fiscales y operar sin fricciones legales."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((item) => (
                <Card key={item.step} interactive className="bg-bg">
                  <span className="font-mono text-xs text-outline">{item.step}</span>
                  <h3 className="type-h3 mt-4 text-on-surface">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contraoferta Ultra Premium vs Estudio Tradicional */}
        <section id="contraoferta" className="section-pad border-y border-ghost">
          <div className="shell grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Por qué somos distintos"
                title="La contraoferta frente al estudio jurídico tradicional"
                description="Eliminamos la facturación por hora impredecible, la derivación a juniors y las respuestas tardías. Operamos como gerencia legal externa (Outside General Counsel)."
              />
              <div className="overflow-hidden border border-ghost-strong bg-surface">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/practice-editorial.jpg"
                    alt="Detalle editorial de escritorio ejecutivo y expedientes en Alvarado & Ríos"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="border border-ghost-strong bg-surface lg:col-span-7">
              <div className="grid grid-cols-12 border-b border-ghost-strong bg-bg px-5 py-3.5 text-xs font-medium uppercase tracking-wider text-outline">
                <div className="col-span-4">Criterio</div>
                <div className="col-span-4">Estudio tradicional</div>
                <div className="col-span-4 text-on-surface">Alvarado &amp; Ríos</div>
              </div>
              <div className="divide-y divide-ghost">
                {COMPETITOR_COMPARISON.map((row) => (
                  <div key={row.axis} className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:gap-4">
                    <div className="text-sm font-medium text-on-surface sm:col-span-4">{row.axis}</div>
                    <div className="flex items-start gap-2 text-xs leading-relaxed text-on-surface-variant sm:col-span-4">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-outline" />
                      <span>{row.traditional}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-on-surface sm:col-span-4">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-on-surface" />
                      <span>{row.ours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pieza Distintiva: Semáforo de Blindaje Corporativo 2026 */}
        <section id="blindaje" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Evaluación preventiva 2026"
              title="Semáforo de blindaje corporativo en 60 segundos"
              description="Verifica en qué nivel de exposición legal y tributaria opera tu empresa hoy frente al SII, la Dirección del Trabajo y la Ley 21.719."
            />
            <CorporateShieldCheck />
            <div className="mt-10">
              <ComplianceGuideLeadMagnet />
            </div>
          </div>
        </section>

        {/* Socios y Precedentes */}
        <section id="socios" className="section-pad border-y border-ghost">
          <div className="shell">
            <SectionHeader
              eyebrow="Dirección de socios"
              title="Atención directa de socios con trayectoria corporativa"
              description="Sin rotación de abogados juniors: cada directorio trabaja directamente con los socios responsables del área corporativa, tributaria y laboral."
            />
            <PartnersAndPrecedents />
          </div>
        </section>

        {/* Diagnóstico Interactivo en UF */}
        <section id="diagnostico" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Simulador de honorarios"
              title="Estima tu plan corporativo o proyecto en UF"
              description="Selecciona tu área prioritaria, tamaño de equipo y régimen tributario para ver entregables sugeridos y rango transparente."
            />
            <LegalDiagnosticCalculator />
          </div>
        </section>

        {/* Proceso */}
        <section id="proceso" className="section-pad bg-surface">
          <div className="shell">
            <SectionHeader eyebrow="Metodología" title="Cómo trabajamos con tu directorio" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="border-t border-ghost-strong pt-5">
                  <span className="font-mono text-xs text-outline">{step.number}</span>
                  <h3 className="type-h3 mt-3 text-on-surface">{step.title}</h3>
                  <p className="mt-2 text-sm text-on-surface-variant">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section-pad border-y border-ghost">
          <div className="shell max-w-3xl">
            <SectionHeader eyebrow="Preguntas frecuentes" title="Criterios claros antes de reunirnos" />
            <div className="divide-y divide-ghost border-y border-ghost">
              {FAQS.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-on-surface">
                    {item.q}
                    <span className="text-outline transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="section-pad bg-surface">
          <div className="shell grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHeader
                eyebrow="Contacto confidencial"
                title="Coordina un diagnóstico con un socio"
                description="Revisamos tus antecedentes preliminares y proponemos un plan concreto con honorarios cerrados en UF."
              />
              <div className="space-y-2 text-sm text-on-surface-variant">
                <p>Correo: {SITE.email}</p>
                <p>WhatsApp: {SITE.phoneDisplay}</p>
                <p>Oficinas: {SITE.city}</p>
              </div>
            </div>
            <Card className="lg:col-span-3 rounded-none bg-bg">
              <ContactForm />
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
