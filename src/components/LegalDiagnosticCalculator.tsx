"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

type TeamSize = "pyme" | "mediana" | "corporativo";
type FocusArea = "tributario" | "laboral" | "corporativo" | "integral";
type TaxRegime = "14d3" | "14d8" | "14a";

const TEAM_OPTIONS: { id: TeamSize; label: string; factor: number }[] = [
  { id: "pyme", label: "1 – 15 personas", factor: 1 },
  { id: "mediana", label: "16 – 60 personas", factor: 1.45 },
  { id: "corporativo", label: "60+ personas / Holding", factor: 2.1 },
];

const FOCUS_OPTIONS: {
  id: FocusArea;
  label: string;
  baseUf: number;
  mode: string;
  deliverables: string[];
}[] = [
  {
    id: "tributario",
    label: "Planificación Tributaria & SII",
    baseUf: 24,
    mode: "Proyecto único o auditoría",
    deliverables: [
      "Revisión de régimen tributario y retiros de socios",
      "Matriz de contingencias frente a fiscalización SII",
      "Propuesta de reestructuración societaria y ahorro fiscal",
    ],
  },
  {
    id: "laboral",
    label: "Cumplimiento Laboral & Ley Karin",
    baseUf: 18,
    mode: "Implementación cerrada",
    deliverables: [
      "Protocolo de prevención e investigación Ley 21.643",
      "Actualización de Reglamento Interno (RIOHS) y contratos",
      "Capacitación legal a jefaturas y canal de denuncias",
    ],
  },
  {
    id: "corporativo",
    label: "Contratos & Pacto de Accionistas",
    baseUf: 28,
    mode: "Proyecto cerrado",
    deliverables: [
      "Redacción o reforma de estatutos SpA / Ltda.",
      "Pacto de accionistas y cláusulas de salida / vesting",
      "Contratos marco con clientes clave y proveedores",
    ],
  },
  {
    id: "integral",
    label: "Asesoría Corporativa Mensual",
    baseUf: 16,
    mode: "Retainer mensual en UF",
    deliverables: [
      "Abogado socio asignado para consultas de gerencia",
      "Revisión ilimitada de contratos comerciales y laborales",
      "Seguimiento tributario trimestral y cumplimiento normativo",
    ],
  },
];

const REGIME_OPTIONS: { id: TaxRegime; label: string; note: string }[] = [
  { id: "14d3", label: "Pro Pyme General (14 D3)", note: "Tasa corporativa reducida y contabilidad completa." },
  { id: "14d8", label: "Pro Pyme Transparente (14 D8)", note: "Tributación directa en impuestos finales de socios." },
  { id: "14a", label: "Régimen Semi Integrado (14 A)", note: "Estructura de mediana o gran empresa / holding." },
];

export function LegalDiagnosticCalculator() {
  const [team, setTeam] = useState<TeamSize>("mediana");
  const [focus, setFocus] = useState<FocusArea>("integral");
  const [regime, setRegime] = useState<TaxRegime>("14d3");

  const result = useMemo(() => {
    const teamObj = TEAM_OPTIONS.find((t) => t.id === team) ?? TEAM_OPTIONS[0];
    const focusObj = FOCUS_OPTIONS.find((f) => f.id === focus) ?? FOCUS_OPTIONS[0];
    const regimeObj = REGIME_OPTIONS.find((r) => r.id === regime) ?? REGIME_OPTIONS[0];
    const regimeBump = regime === "14a" ? 1.2 : 1;

    const minUf = Math.round(focusObj.baseUf * teamObj.factor * regimeBump);
    const maxUf = Math.round(minUf * 1.25);

    const priority =
      team === "corporativo" || regime === "14a"
        ? "Alta · Requiere revisión societaria y fiscal preventiva"
        : team === "mediana"
          ? "Media-Alta · Recomendado blindaje laboral y contractual"
          : "Preventiva · Ideal para ordenar base societaria antes de escalar";

    const waText = `Hola, completé el diagnóstico referencial de ${SITE.name}: Área "${focusObj.label}", equipo "${teamObj.label}", régimen "${regimeObj.label}" (estimación ${minUf}–${maxUf} UF). Me gustaría agendar una reunión.`;

    return {
      teamObj,
      focusObj,
      regimeObj,
      minUf,
      maxUf,
      priority,
      waHref: SITE.whatsappHref(waText),
    };
  }, [team, focus, regime]);

  return (
    <div className="grid gap-8 border border-ghost-strong bg-bg p-6 sm:p-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div>
          <p className="type-label mb-3">1. Área prioritaria</p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {FOCUS_OPTIONS.map((opt) => {
              const active = focus === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFocus(opt.id)}
                  className={`border px-4 py-3 text-left text-sm transition-colors ${
                    active
                      ? "border-primary bg-primary text-on-primary font-medium"
                      : "border-ghost-strong bg-surface text-on-surface hover:border-on-surface"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="type-label mb-3">2. Tamaño de la organización</p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {TEAM_OPTIONS.map((opt) => {
              const active = team === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTeam(opt.id)}
                  className={`border px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "border-primary bg-primary text-on-primary font-medium"
                      : "border-ghost-strong bg-surface text-on-surface hover:border-on-surface"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="type-label mb-3">3. Régimen tributario actual</p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {REGIME_OPTIONS.map((opt) => {
              const active = regime === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRegime(opt.id)}
                  className={`border px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "border-primary bg-primary text-on-primary font-medium"
                      : "border-ghost-strong bg-surface text-on-surface hover:border-on-surface"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-on-surface-variant">{result.regimeObj.note}</p>
        </div>
      </div>

      <div className="flex flex-col justify-between border border-ghost bg-surface p-6 lg:col-span-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
            <ShieldCheck className="h-4 w-4 text-on-surface" />
            Estimación referencial
          </div>

          <div className="mt-4 border-b border-ghost pb-4">
            <p className="text-xs text-on-surface-variant">{result.focusObj.mode}</p>
            <p className="mt-1 font-display text-3xl font-semibold tracking-tight text-on-surface">
              {result.minUf} – {result.maxUf} UF
            </p>
            <p className="mt-2 text-xs text-on-surface-variant">
              Prioridad sugerida: <strong className="text-on-surface">{result.priority}</strong>
            </p>
          </div>

          <ul className="mt-5 space-y-2.5 text-sm text-on-surface-variant">
            {result.focusObj.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-on-surface" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-3 border-t border-ghost pt-5">
          <a
            href="#contacto"
            className="inline-flex h-11 w-full items-center justify-center gap-2 bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            Solicitar propuesta formal <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={result.waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-full items-center justify-center border border-ghost-strong px-4 text-sm font-medium text-on-surface transition-colors hover:bg-bg"
          >
            Enviar este diagnóstico por WhatsApp →
          </a>
          <p className="text-[11px] leading-relaxed text-outline">
            Valores referenciales de demostración sujetos a alcance final. Demo B2B diseñada por Studio Onyx.
          </p>
        </div>
      </div>
    </div>
  );
}
