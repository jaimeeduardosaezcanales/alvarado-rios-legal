import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { LegalDiagnosticCalculator } from "@/components/LegalDiagnosticCalculator";
import { FAQS, PROCESS_STEPS, SERVICES } from "@/data/b2b";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Navbar ctaLabel="Solicitar diagnóstico" ctaHref="#contacto" />
      <main>
        {/* Hero */}
        <section className="section-pad border-b border-ghost">
          <div className="shell max-w-4xl">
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
              laboral con honorarios claros en UF y trato directo con socios.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="#diagnostico">
                Evaluar mi empresa <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <a
                href={SITE.whatsappHref("Hola, quiero coordinar un diagnóstico jurídico-tributario.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center px-3 text-sm font-medium text-on-surface-variant hover:text-on-surface"
              >
                Hablar por WhatsApp →
              </a>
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

        {/* Diagnóstico Interactivo */}
        <section id="diagnostico" className="section-pad border-y border-ghost">
          <div className="shell">
            <SectionHeader
              eyebrow="Diagnóstico interactivo"
              title="Estima el alcance y honorario referencial en UF"
              description="Selecciona tu área prioritaria, tamaño de equipo y régimen tributario para ver entregables sugeridos antes de agendar."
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
    </>
  );
}
