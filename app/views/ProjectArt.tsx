function Documents() {
  return (
    <>
      <path d="m-6 58 110 55 170-85M8 115 186 26l124 62M120 25l165 82" opacity=".25" strokeDasharray="3 4" />
      {[94, 76, 58].map((y, index) => (
        <g key={y} transform={`translate(160 ${y}) scale(1 .5) rotate(45)`}>
          <rect x="-46" y="-46" width="92" height="92" rx="9" fill="var(--surface)" strokeWidth="1.8" />
          <rect x="-46" y="-46" width="92" height="92" rx="9" fill="currentColor" opacity={0.08 + index * 0.07} />
          {index === 2 && <path d="M-28-18h50m-50 13h55M-28 8h53m-53 13h30" strokeWidth="3" />}
        </g>
      ))}
      <path d="M81 61h-9L57 53H1m235 33h12l18-9h48M81 89H36m198-42h44" opacity=".6" />
      <circle cx="81" cy="61" r="3" fill="currentColor" />
      <circle cx="236" cy="86" r="3" fill="currentColor" />
    </>
  );
}

function Clock() {
  return (
    <g transform="translate(160 76)">
      <path d="M-158 0H158M0-72V72" strokeDasharray="3 5" opacity=".3" />
      <circle r="61" opacity=".26" />
      <circle r="39" opacity=".5" fill="currentColor" fillOpacity=".12" />
      <path d="M0-51a51 51 0 0 1 44 76" strokeWidth="5" />
      <path d="M-44 25A51 51 0 0 1-28-43" strokeWidth="5" opacity=".5" />
      {Array.from({ length: 60 }, (_, i) => (
        <path key={i} transform={`rotate(${6 * i})`} d={i % 5 ? "M0-43v-3" : "M0-40v-6"} />
      ))}
      <path d="M-17-12 0 0l22-23" strokeWidth="3" strokeLinecap="round" />
      <circle r="4" fill="currentColor" />
      <circle cx="-61" r="2" fill="currentColor" />
      <circle cx="61" r="2" fill="currentColor" />
    </g>
  );
}

function Video() {
  return (
    <>
      <path d="M0 74h320M0 92h320M0 56h320" strokeDasharray="3 5" opacity=".28" />
      {Array.from({ length: 56 }, (_, i) => {
        const amplitude = 5 + 24 * Math.abs(Math.sin(i * 0.42) * Math.cos(i * 3.8));
        return <path key={i} d={`M${5 + i * 5.6} ${74 - amplitude}v${2 * amplitude}`} opacity=".52" strokeWidth="1.8" />;
      })}
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${102 + 11 * i} ${51 - 10 * i})`}>
          <rect width="96" height="68" rx="7" fill="var(--surface)" strokeWidth="1.5" />
          <rect width="96" height="68" rx="7" fill="currentColor" opacity="0.13" />
        </g>
      ))}
      <path d="M142 72v26l22-13Z" fill="currentColor" />
    </>
  );
}

export function ProjectArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 320 150" stroke="currentColor" fill="none" aria-hidden="true">
      {name === "content-publisher" ? <Documents /> : name === "ai-time-guard" ? <Clock /> : <Video />}
    </svg>
  );
}
