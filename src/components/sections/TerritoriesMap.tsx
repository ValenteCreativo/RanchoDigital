"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { territories } from "@/lib/data";
import SensorPulse from "@/components/ui/SensorPulse";

const sensorPositions = [
  { id: "oaxaca-bioacoustic", x: 280, y: 320, label: "Oaxaca", status: "active" as const },
  { id: "amazon-headwaters", x: 480, y: 420, label: "Amazon", status: "active" as const },
  { id: "patagonia-steppe", x: 380, y: 620, label: "Patagonia", status: "monitoring" as const },
];

export default function TerritoriesMap() {
  const router = useRouter();

  return (
    <section id="territories" className="relative py-32 bg-bg-dark overflow-hidden">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-copper/40" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
              Active Territories
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-bone mb-4">
            The Living Map
          </h2>
          <p className="text-sand/50 text-lg max-w-xl">
            Three territories. Twenty-five sensors. One mission — to make environmental
            stewardship visible, ownable, and alive.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Map visualization */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="relative rounded border border-sand/10 bg-bg-mid overflow-hidden aspect-[4/3]">
            {/* Map background */}
            <div className="absolute inset-0 bg-gradient-radial from-forest/10 via-bg-mid to-bg-dark" />

            {/* Grid lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 760 570">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(232,220,200,0.04)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* LATAM outline — simplified */}
              <path
                d="M 200,80 Q 280,60 340,90 Q 400,120 420,160 Q 440,200 460,220 Q 500,240 520,280 Q 540,320 530,380 Q 520,440 500,480 Q 480,520 460,560 Q 440,580 420,570 Q 400,560 380,540 Q 360,520 340,500 Q 300,460 280,420 Q 260,380 250,340 Q 240,300 230,260 Q 220,220 210,180 Q 200,140 200,80Z"
                fill="rgba(45, 74, 45, 0.08)"
                stroke="rgba(45, 74, 45, 0.2)"
                strokeWidth="1"
              />

              {/* Topographic contours */}
              <path
                d="M 220,200 Q 300,180 380,210 Q 460,240 500,200"
                fill="none"
                stroke="rgba(232,220,200,0.05)"
                strokeWidth="1"
              />
              <path
                d="M 230,280 Q 310,260 390,290 Q 470,320 510,280"
                fill="none"
                stroke="rgba(232,220,200,0.05)"
                strokeWidth="1"
              />
              <path
                d="M 240,360 Q 320,340 400,370 Q 480,400 520,360"
                fill="none"
                stroke="rgba(232,220,200,0.05)"
                strokeWidth="1"
              />

              {/* Sensor pulses */}
              {sensorPositions.map((sensor) => (
                <SensorPulse
                  key={sensor.id}
                  x={sensor.x}
                  y={sensor.y}
                  label={sensor.label}
                  status={sensor.status}
                  onClick={() => router.push(`/territory/${sensor.id}`)}
                />
              ))}
            </svg>

            {/* Map legend */}
            <div className="absolute bottom-4 left-4 flex flex-col gap-1.5">
              {[
                { color: "bg-forest", label: "Active" },
                { color: "bg-atmo-blue", label: "Monitoring" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${item.color}`} />
                  <span className="text-[9px] uppercase tracking-widest text-sand/40">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Live indicator */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-forest pulse-glow" />
              <span className="text-[9px] uppercase tracking-widest text-sand/40">Live</span>
            </div>
          </div>
        </motion.div>

        {/* Territory cards */}
        <div className="flex flex-col gap-4">
          {territories.map((territory, i) => (
            <motion.div
              key={territory.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              onClick={() => router.push(`/territory/${territory.id}`)}
              className="group cursor-pointer p-5 rounded border border-sand/10 bg-bg-mid hover:border-copper/30 hover:bg-bg-card transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        territory.status === "active" ? "bg-forest" : "bg-atmo-blue"
                      }`}
                    />
                    <span className="text-[9px] uppercase tracking-widest text-sand/40">
                      {territory.country} · {territory.biome}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-bone group-hover:text-sand transition-colors">
                    {territory.name}
                  </h3>
                </div>
                <span className="text-[9px] uppercase tracking-widest text-copper/60 group-hover:text-copper transition-colors">
                  Explore →
                </span>
              </div>

              <p className="text-sand/40 text-sm mb-4 leading-relaxed">
                {territory.description}
              </p>

              <div className="flex items-center gap-6">
                <div>
                  <div className="text-lg font-light text-sand">{territory.stewards}</div>
                  <div className="text-[9px] uppercase tracking-widest text-sand/30">Stewards</div>
                </div>
                <div>
                  <div className="text-lg font-light text-sand">{territory.sensors}</div>
                  <div className="text-[9px] uppercase tracking-widest text-sand/30">Sensors</div>
                </div>
                <div>
                  <div className="text-lg font-light text-sand">{territory.area}</div>
                  <div className="text-[9px] uppercase tracking-widest text-sand/30">Area</div>
                </div>
                <div className="ml-auto">
                  <div className="text-lg font-light text-copper">${territory.sponsorPrice}</div>
                  <div className="text-[9px] uppercase tracking-widest text-sand/30">USDC</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
