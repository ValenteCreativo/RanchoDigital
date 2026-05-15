"use client";

export default function TopoLines({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <style>{`
          .topo-line {
            fill: none;
            stroke: rgba(232, 220, 200, 0.06);
            stroke-width: 1;
          }
          .topo-line-accent {
            fill: none;
            stroke: rgba(184, 115, 51, 0.08);
            stroke-width: 0.8;
          }
        `}</style>
      </defs>
      {/* Topographic contour lines */}
      <path className="topo-line" d="M-100,200 Q200,180 400,220 Q600,260 800,200 Q1000,140 1200,190 Q1400,240 1600,200" />
      <path className="topo-line" d="M-100,280 Q200,260 400,300 Q600,340 800,280 Q1000,220 1200,270 Q1400,320 1600,280" />
      <path className="topo-line" d="M-100,360 Q200,340 400,380 Q600,420 800,360 Q1000,300 1200,350 Q1400,400 1600,360" />
      <path className="topo-line" d="M-100,440 Q200,420 400,460 Q600,500 800,440 Q1000,380 1200,430 Q1400,480 1600,440" />
      <path className="topo-line" d="M-100,520 Q200,500 400,540 Q600,580 800,520 Q1000,460 1200,510 Q1400,560 1600,520" />
      <path className="topo-line" d="M-100,600 Q200,580 400,620 Q600,660 800,600 Q1000,540 1200,590 Q1400,640 1600,600" />
      <path className="topo-line" d="M-100,680 Q200,660 400,700 Q600,740 800,680 Q1000,620 1200,670 Q1400,720 1600,680" />
      <path className="topo-line" d="M-100,760 Q200,740 400,780 Q600,820 800,760 Q1000,700 1200,750 Q1400,800 1600,760" />
      
      {/* Accent lines */}
      <path className="topo-line-accent" d="M-100,240 Q300,210 500,260 Q700,310 900,240 Q1100,170 1300,230 Q1500,290 1700,240" />
      <path className="topo-line-accent" d="M-100,480 Q300,450 500,500 Q700,550 900,480 Q1100,410 1300,470 Q1500,530 1700,480" />
      <path className="topo-line-accent" d="M-100,720 Q300,690 500,740 Q700,790 900,720 Q1100,650 1300,710 Q1500,770 1700,720" />
      
      {/* Subtle grid dots */}
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 12 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * 130 + 60}
            cy={row * 110 + 60}
            r="1"
            fill="rgba(232, 220, 200, 0.04)"
          />
        ))
      )}
    </svg>
  );
}
