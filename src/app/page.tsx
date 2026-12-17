import Image from "next/image";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { LegalDiagnosticCalculator } from "@/components/LegalDiagnosticCalculator";
import { CorporateShieldCheck } from "@/components/CorporateShieldCheck";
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
        {/* Hero */}
        <section className="section-pad border-b border-ghost">
          <div className="shell">
            <div className="max-w-4xl">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="border border-ghost-strong bg-surface px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-on-surface-variant">
                  Demo B2B · Studio Onyx
                </span>
                <p className="type-label">
                  {SITE.name} · {SITE.city}
                </p>
              </div>
              <h1 className="type-display text-on-surface">
                Asesoría jurídica corporativa, tributaria y laboral para empresas en crecimiento.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
                Estructuramos sociedades, defendemos tu posición tributaria ante el SII y blindamos tu cumplimiento
                laboral con honorarios cerrados en UF, SLA garantizado y trato directo con socios.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href="#blindaje">
                  Evaluar blindaje de mi empresa <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <a
                  href={SITE.whatsappHref("Hola, quiero coordinar un diagnóstico jurídico-tributario.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center px-3 text-sm font-medium text-on-surface-variant hover:text-on-surface"
                >
                  Hablar con un socio por WhatsApp →
                </a>
              </div>
            </div>

            <div className="mt-12 overflow-hidden border border-ghost-strong bg-surface">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/hero-office.jpg"
                  alt="Sala de directorio arquitectónica de Alvarado & Ríos con vista a la cordillera"
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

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
          </div>
        </section>

        {/* Diagnóstico Interactivo en UF */}
        <section id="diagnostico" className="section-pad border-y border-ghost">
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
