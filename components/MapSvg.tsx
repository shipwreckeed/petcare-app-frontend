export default function MapSvg() {
  return (
    <div className="map" role="img" aria-label="Mapa de ubicación (imagen estática)">
      <svg viewBox="0 0 300 300" aria-hidden="true">
        <g stroke="var(--border)" strokeWidth="14" fill="none"><path d="M60 0V300M130 0V300M200 0V300M0 90H300M0 210H300" /></g>
        <path d="M0 20 L300 280" stroke="var(--surface)" strokeWidth="22" />
        <path d="M0 20 L300 280" stroke="var(--border)" strokeWidth="2" strokeDasharray="8 8" />
        <g transform="translate(165 120)">
          <path d="M0 -30 C-16 -30 -24 -18 -24 -6 C-24 12 0 30 0 30 C0 30 24 12 24 -6 C24 -18 16 -30 0 -30Z" fill="var(--primary)" />
          <circle cx="0" cy="-7" r="8" fill="var(--surface)" />
        </g>
      </svg>
    </div>
  );
}
