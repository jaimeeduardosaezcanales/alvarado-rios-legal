"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Download, FileText, Lock, X } from "lucide-react";

const PDF_URL = "/docs/guia-ley-karin-y-21719-alvarado-rios.pdf";

export function ComplianceGuideLeadMagnet() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "unlocked" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const company = String(fd.get("company") || "").trim();

    if (!name || !email || !email.includes("@")) {
      setStatus("error");
      setErrorMsg("Ingresa tu nombre y un correo corporativo válido.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          message: "Descarga Lead Magnet: Guía Ejecutiva Ley Karin (21.643) & Ley 21.719 de Datos (PDF).",
        }),
      });
      if (!res.ok) throw new Error("No se pudo registrar la descarga.");
      setStatus("unlocked");
      window.open(PDF_URL, "_blank", "noopener,noreferrer");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Error inesperado.");
    }
  }

  return (
    <>
      <div className="flex flex-col justify-between gap-6 border border-ghost-strong bg-bg p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-ghost-strong bg-surface text-on-surface">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="type-label">Recurso ejecutivo gratuito · PDF 2026</p>
            <h3 className="type-h3 mt-1.5 text-on-surface">Guía Ley Karin (21.643) &amp; Ley 21.719 de Datos</h3>
            <p className="mt-1.5 max-w-2xl text-sm text-on-surface-variant">
              Checklist práctico para gerencias y directorios en Chile: protocolos exigidos por la DT, plazos de la
              nueva Agencia de Protección de Datos y blindaje tributario preventivo.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
        >
          <Download className="h-4 w-4" />
          Descargar Guía Ley Karin &amp; Ley 21.719 (PDF)
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Descargar Guía Ley Karin y Ley 21.719"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md border border-ghost-strong bg-bg p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="type-label">Descarga inmediata · PDF</p>
                <h4 className="type-h3 mt-1 text-on-surface">Guía Ley Karin &amp; Ley 21.719</h4>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar ventana"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-ghost text-on-surface-variant hover:text-on-surface"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {status === "unlocked" ? (
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 border border-ghost-strong bg-surface p-4 text-sm text-on-surface">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-medium">Guía desbloqueada</p>
                    <p className="mt-1 text-xs text-on-surface-variant">
                      Si el PDF no se abrió automáticamente en una pestaña nueva, descárgalo directamente abajo.
                    </p>
                  </div>
                </div>
                <a
                  href={PDF_URL}
                  download
                  className="inline-flex h-11 w-full items-center justify-center gap-2 bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  Abrir / Guardar PDF ahora
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 space-y-4">
                <p className="text-xs leading-relaxed text-on-surface-variant">
                  Ingresa tu correo corporativo para abrir el PDF de inmediato. Sin spam ni listas masivas.
                </p>
                <label className="block text-sm">
                  <span className="mb-1 block text-xs text-on-surface-variant">Nombre completo</span>
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Ej. Rodrigo Valenzuela"
                    className="h-11 w-full border border-ghost-strong bg-surface px-3.5 text-sm text-on-surface placeholder:text-outline"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block text-xs text-on-surface-variant">Correo corporativo</span>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="gerencia@tuempresa.cl"
                    className="h-11 w-full border border-ghost-strong bg-surface px-3.5 text-sm text-on-surface placeholder:text-outline"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block text-xs text-on-surface-variant">Empresa (opcional)</span>
                  <input
                    name="company"
                    type="text"
                    placeholder="Nombre de tu organización"
                    className="h-11 w-full border border-ghost-strong bg-surface px-3.5 text-sm text-on-surface placeholder:text-outline"
                  />
                </label>

                {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  {status === "sending" ? "Desbloqueando PDF..." : "Desbloquear y descargar PDF"}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-outline">
                  <Lock className="h-3 w-3" /> Confidencialidad garantizada bajo Ley 21.719
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
