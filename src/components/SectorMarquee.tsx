const ITEMS = [
  { name: "CORPORATIVO", sub: "SpA · HOLDINGS · M&A" },
  { name: "TRIBUTARIO SII", sub: "LEY 21.210 · DEFENSA" },
  { name: "LEY KARIN", sub: "PROTOCOLO 21.643" },
  { name: "DATOS 21.719", sub: "COMPLIANCE DIGITAL" },
  { name: "DIRECTORIOS", sub: "OUTSIDE GENERAL COUNSEL" },
  { name: "CONTRATOS B2B", sub: "ALTO VALOR · SLA 24H" },
  { name: "REESTRUCTURACIÓN", sub: "PATRIMONIO & SOCIOS" },
] as const;

export function SectorMarquee() {
  return (
    <section
      aria-label="Áreas y sectores asesorados"
      className="border-b border-white/10 bg-[#151b24] py-10 text-white"
    >
      <div className="shell text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
          Áreas de blindaje y cumplimiento corporativo
        </p>
      </div>

      <div
        className="relative mt-7 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="marquee-track items-center gap-14 px-7">
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="flex shrink-0 flex-col items-center">
              <span className="font-display text-lg font-semibold tracking-[0.14em] text-white/70 transition-colors hover:text-white">
                {item.name}
              </span>
              <span className="mt-0.5 text-[10px] tracking-[0.18em] text-white/35">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="shell mt-7 text-center">
        <p className="text-[11px] tracking-[0.2em] text-white/40">
          INMOBILIARIA · TECNOLOGÍA · CONSTRUCCIÓN · LOGÍSTICA · SALUD · ENERGÍA · AGROINDUSTRIA
        </p>
      </div>
    </section>
  );
}
