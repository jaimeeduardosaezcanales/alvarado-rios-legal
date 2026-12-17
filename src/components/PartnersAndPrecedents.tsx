import Image from "next/image";
import { Scale } from "lucide-react";

const PARTNERS = [
  {
    name: "Cristóbal Alvarado",
    role: "Socio Director · Derecho Corporativo & M&A",
    credentials: "Abogado U. de Chile · LL.M. Derecho de la Empresa · Ex director legal de grupos inmobiliarios.",
    image: "/images/partner-alvarado.jpg",
  },
  {
    name: "Francisca Ríos",
    role: "Socia · Planificación Tributaria & Defensa SII",
    credentials: "Abogada PUC · Magíster en Dirección y Gestión Tributaria · Especialista en reorganizaciones y TTA.",
    image: "/images/partner-rios.jpg",
  },
  {
    name: "Andrés Méndez",
    role: "Socio · Laboral Corporativo & Compliance",
    credentials: "Abogado U. Austral · Diplomado en Compliance & Protección de Datos · Auditor Ley Karin y 21.719.",
    image: "/images/partner-mendez.jpg",
  },
] as const;

const PRECEDENTS = [
  {
    code: "CASO TIPO 01 · TRIBUTARIO SII",
    title: "Reorganización societaria y defensa ante fiscalización de retiros",
    sector: "Grupo industrial / 45 colaboradores · Región de Los Ríos",
    scope:
      "Reestructuración de 3 sociedades operativas hacia un holding SpA con neutralidad tributaria y defensa administrativa exitosa frente a observaciones de Operación Renta.",
  },
  {
    code: "CASO TIPO 02 · GOBIERNO CORPORATIVO",
    title: "Pacto de accionistas y blindaje de entrada de inversionista",
    sector: "Empresa tecnológica B2B · Santiago",
    scope:
      "Redacción de pacto de accionistas, cláusulas de vesting, derecho de arrastre (drag-along) y contratos marco con clientes corporativos en menos de 15 días hábiles.",
  },
  {
    code: "CASO TIPO 03 · LABORAL & COMPLIANCE",
    title: "Adecuación integral a Ley Karin (21.643) y Ley 21.719",
    sector: "Red de servicios de salud / 85 trabajadores · Zona Sur",
    scope:
      "Actualización completa de RIOHS, protocolo y canal confidencial de denuncias, capacitación certificada a jefaturas y matriz de consentimiento de datos clínicos.",
  },
] as const;

export function PartnersAndPrecedents() {
  return (
    <div className="space-y-14">
      {/* Socios */}
      <div className="grid gap-6 md:grid-cols-3">
        {PARTNERS.map((partner) => (
          <article key={partner.name} className="overflow-hidden border border-ghost-strong bg-bg">
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-ghost bg-surface">
              <Image
                src={partner.image}
                alt={`Retrato editorial de ${partner.name}, ${partner.role}`}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-top"
              />
            </div>
            <div className="p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-outline">{partner.role}</p>
              <h3 className="type-h3 mt-2 text-on-surface">{partner.name}</h3>
              <p className="mt-2.5 text-xs leading-relaxed text-on-surface-variant">{partner.credentials}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Precedentes tipo */}
      <div>
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-ghost pb-3">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-on-surface">
            <Scale className="h-4 w-4" />
            Precedentes tipo anonimizados (Ejemplos de alcance)
          </div>
          <span className="text-[11px] text-outline">Material referencial de demostración</span>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PRECEDENTS.map((item) => (
            <div key={item.code} className="flex flex-col justify-between border border-ghost-strong bg-bg p-6">
              <div>
                <p className="font-mono text-[11px] text-outline">{item.code}</p>
                <h4 className="mt-3 font-display text-base font-semibold leading-snug text-on-surface">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs font-medium text-on-surface-variant">{item.sector}</p>
                <p className="mt-3 text-xs leading-relaxed text-on-surface-variant">{item.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
