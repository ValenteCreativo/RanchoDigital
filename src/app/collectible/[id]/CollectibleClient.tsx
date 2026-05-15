"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Territory, rarityColors } from "@/lib/data";
import TopoLines from "@/components/ui/TopoLines";

interface Props {
  territory: Territory;
}

export default function CollectibleClient({ territory }: Props) {
  const { collectible, environmental } = territory;

  return (
    <main className="min-h-screen bg-bg-dark relative overflow-hidden">
      <TopoLines className="opacity-20" />
      <div className="absolute inset-0 bg-gradient-radial from-copper/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        {/* Back */}
        <Link
          href={`/territory/${territory.id}`}
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-sand/40 hover:text-sand transition-colors mb-12"
        >
          ← {territory.name}
        </Link>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Collectible art */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-square rounded border border-copper/20 bg-gradient-to-br from-bg-dark via-forest/15 to-bg-dark overflow-hidden">
              {/* Background layers */}
              <div className="absolute inset-0">
                <svg className="w-full h-full opacity-15" viewBox="0 0 400 400">
                  {/* Topographic rings */}
                  {[80, 120, 160, 200, 240].map((r, i) => (
                    <circle
                      key={r}
                      cx="200"
                      cy="200"
                      r={r}
                      fill="none"
                      stroke="#B87333"
                      strokeWidth="0.5"
                      opacity={1 - i * 0.15}
                    />
                  ))}
                  {/* Contour lines */}
                  <path d="M0,100 Q100,80 200,100 Q300,120 400,100" fill="none" stroke="#2D4A2D" strokeWidth="0.5" />
                  <path d="M0,200 Q100,180 200,200 Q300,220 400,200" fill="none" stroke="#2D4A2D" strokeWidth="0.5" />
                  <path d="M0,300 Q100,280 200,300 Q300,320 400,300" fill="none" stroke="#2D4A2D" strokeWidth="0.5" />
                  {/* Grid */}
                  {Array.from({ length: 8 }).map((_, i) =>
                    Array.from({ length: 8 }).map((_, j) => (
                      <circle
                        key={`${i}-${j}`}
                        cx={i * 57 + 28}
                        cy={j * 57 + 28}
                        r="1"
                        fill="rgba(232,220,200,0.1)"
                      />
                    ))
                  )}
                </svg>
              </div>

              {/* Center collectible */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="text-center"
                >
                  <div className="text-8xl text-copper/40 mb-4">◈</div>
                  <div className="font-serif text-2xl text-bone mb-1">{collectible.name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-sand/40">
                    {collectible.edition}
                  </div>
                </motion.div>
              </div>

              {/* Corner marks */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-copper/30" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-copper/30" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-copper/30" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-copper/30" />

              {/* Live indicator */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-forest pulse-glow" />
                <span className="text-[8px] uppercase tracking-widest text-sand/40">Live</span>
              </div>

              {/* Stage indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1">
                {Array.from({ length: collectible.maxStages }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 w-6 rounded-full ${
                      i < collectible.evolutionStage ? "bg-copper" : "bg-sand/10"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Environmental snapshot */}
            <div className="mt-4 p-4 rounded border border-sand/10 bg-bg-mid">
              <div className="text-[9px] uppercase tracking-widest text-sand/30 mb-3">
                Environmental Snapshot · {environmental.lastUpdated}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Temp", value: `${environmental.temperature}°C` },
                  { label: "Humidity", value: `${environmental.humidity}%` },
                  { label: "Birds", value: environmental.birdCount },
                  { label: "Air", value: `${environmental.airQuality}/100` },
                  { label: "Canopy", value: `${environmental.canopyCover}%` },
                  { label: "Activity", value: environmental.birdActivity },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="text-sm text-sand/70">{item.value}</div>
                    <div className="text-[8px] uppercase tracking-widest text-sand/30">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Collectible details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <div className={`text-[10px] uppercase tracking-widest mb-2 ${rarityColors[collectible.rarity]}`}>
                {collectible.rarity} · {collectible.edition}
              </div>
              <h1 className="font-serif text-4xl text-bone mb-2">{collectible.name}</h1>
              <p className="text-sand/50">
                A living record of {territory.name}. This collectible evolves as the ecosystem
                changes — rainfall, bird activity, seasonal shifts.
              </p>
            </div>

            {/* Evolution */}
            <div className="p-5 rounded border border-sand/10 bg-bg-mid">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-medium text-sand">Evolution Stage</h3>
                <span className="text-sm text-copper">
                  {collectible.evolutionStage} / {collectible.maxStages}
                </span>
              </div>
              <div className="flex gap-1 mb-3">
                {Array.from({ length: collectible.maxStages }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      i < collectible.evolutionStage ? "bg-copper" : "bg-sand/10"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[10px] text-sand/30">
                Evolves based on environmental activity, rainfall, bird counts, and seasonal changes.
              </p>
            </div>

            {/* Traits */}
            <div className="p-5 rounded border border-sand/10 bg-bg-mid">
              <h3 className="text-sm font-medium text-sand mb-4">Traits</h3>
              <div className="grid grid-cols-2 gap-2">
                {collectible.traits.map((trait) => (
                  <div
                    key={trait.trait_type}
                    className="p-3 rounded bg-bg-dark/50 border border-sand/5"
                  >
                    <div className="text-[9px] uppercase tracking-widest text-sand/30 mb-1">
                      {trait.trait_type}
                    </div>
                    <div className="text-sm text-sand/70">{trait.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Metadata */}
            <div className="p-5 rounded border border-sand/10 bg-bg-mid">
              <h3 className="text-sm font-medium text-sand mb-4">On-Chain Data</h3>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-sand/30">Contract</span>
                  <span className="text-sand/50">0x1a2b...3c4d</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sand/30">Token ID</span>
                  <span className="text-sand/50">#021</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sand/30">Network</span>
                  <span className="text-atmo-blue/70">Base</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sand/30">Standard</span>
                  <span className="text-sand/50">ERC-721</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sand/30">Metadata</span>
                  <span className="text-sand/50">ipfs://Qm...xyz</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Link
                href={`/territory/${territory.id}`}
                className="flex-1 py-3 text-center text-xs uppercase tracking-widest border border-sand/20 text-sand/60 hover:border-sand/40 hover:text-sand transition-all rounded-sm"
              >
                View Territory
              </Link>
              <Link
                href={`/sponsor/${territory.id}`}
                className="flex-1 py-3 text-center text-xs uppercase tracking-widest bg-copper text-bg-dark hover:bg-muted-orange transition-all rounded-sm font-medium"
              >
                Sponsor Another
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
