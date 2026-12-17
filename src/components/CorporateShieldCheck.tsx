"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

const CONTROLS = [
  {
    id: "ley-karin",
    title: "Protocolo y RIOHS actualizados a Ley Karin (21.643)",
    risk: "Multas de la Dirección del Trabajo y responsabilidad civil ante denuncias.",
  },
  {
    id: "pacto-accionistas",
    title: "Pacto de accionistas vigente con cláusulas de salida",
    risk: "Bloqueo societario y litigios entre socios ante venta o retiro.",
  },
  {
    id: "regimen-sii",
    title: "Auditoría tributaria y retiros revisados antes de Operación Renta",
    risk: "Sobrepago fiscal o liquidaciones y multas en fiscalización del SII.",
  },
  {
    id: "contratos-marco",
    title: "Contratos comerciales con limitación de responsabilidad y cobranza",
    risk: "Exposición patrimonial ante incumplimientos de clientes o proveedores.",
  },
  {
    id: "ley-datos",
    title: "Adecuación a Ley 21.719 de Protección de Datos Personales",
    risk: "Sanciones de la nueva Agencia de Protección de Datos (vigencia dic. 2026).",
  },
] as const;

export function CorporateShieldCheck() {
  const [checked, setChecked] = useState<string[]>(["contratos-marco"]);

  function toggle(id: string) {
    setChecked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  const analysis = useMemo(() => {
    const score = Math.round((checked.length / CONTROLS.length) * 100);
    const missing = CONTROLS.filter((c) => !checked.includes(c.id));

    const status =
      score >= 80
        ? { label: "Blindaje sólido", tone: "text-on-surface", note: "Tu empresa cubre la base crítica; conviene mantener monitoreo trimestral." }
        : score >= 40
          ? { label: "Exposición moderada", tone: "text-on-surface", note: "Existen brechas relevantes que suelen gatillar multas o conflictos evitables." }
          : { label: "Exposición alta", tone: "text-on-surface", note: "Recomendamos una auditoría preventiva prioritaria antes del próximo cierre fiscal." };

    const waText = `Hola ${SITE.name}, hice el Semáforo de Blindaje Corporativo (${score}/100). Brechas detectadas: ${
      missing.length ? missing.map((m) => m.title).join("; ") : "Ninguna crítica"
    }. Quiero agendar una auditoría preventiva.`;

    return { score, missing, status, waHref: SITE.whatsappHref(waText) };
  }, [checked]);

  return (
    <div className="grid gap-8 border border-ghost-strong bg-bg p-6 sm:p-8 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-7">
        <p className="type-label mb-2">Marca lo que tu empresa ya tiene resuelto hoy</p>
        {CONTROLS.map((ctrl) => {
          const active = checked.includes(ctrl.id);
          return (
            <button
              key={ctrl.id}
              type="button"
              onClick={() => toggle(ctrl.id)}
              className={`flex w-full items-start gap-3.5 border p-4 text-left transition-colors ${
                active
                  ? "border-primary bg-surface text-on-surface"
                  : "border-ghost-strong bg-bg text-on-surface-variant hover:border-on-surface"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                  active ? "border-primary bg-primary text-on-primary" : "border-ghost-strong"
                }`}
              >
                {active && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className="block">
                <span className="block text-sm font-medium text-on-surface">{ctrl.title}</span>
                <span className="mt-1 block text-xs text-on-surface-variant">{ctrl.risk}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between border border-ghost bg-surface p-6 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
              {analysis.score >= 80 ? (
                <ShieldCheck className="h-4 w-4 text-on-surface" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-on-surface" />
              )}
              Índice de blindaje
            </span>
            <span className="font-mono text-xs text-outline">{checked.length}/{CONTROLS.length}</span>
          </div>

          <p className="mt-4 font-display text-5xl font-semibold tracking-tight text-on-surface">
            {analysis.score}%
          </p>
          <p className="mt-2 text-sm font-semibold text-on-surface">{analysis.status.label}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-on-surface-variant">{analysis.status.note}</p>

          <div className="mt-5 h-2 w-full bg-ghost">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${analysis.score}%` }}
            />
          </div>

          {analysis.missing.length > 0 && (
            <div className="mt-5 border-t border-ghost pt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-outline">
                Brechas prioritarias ({analysis.missing.length})
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-on-surface-variant">
                {analysis.missing.map((m) => (
                  <li key={m.id}>— {m.title}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-6 border-t border-ghost pt-5">
          <a
            href={analysis.waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-full items-center justify-center bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            Revisar brechas con un socio por WhatsApp →
          </a>
        </div>
      </div>
    </div>
  );
}
