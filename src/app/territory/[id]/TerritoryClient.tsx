"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Territory, statusColors, statusLabels } from "@/lib/data";
import EnvironmentalPanel from "@/components/territory/EnvironmentalPanel";
import JournalFeed from "@/components/territory/JournalFeed";
import CollectiblePreviewCard from "@/components/territory/CollectiblePreviewCard";
import TopoLines from "@/components/ui/TopoLines";

interface Props {
  territory: Territory;
}

export default function TerritoryClient({ territory }: Props) {
  return (
    <main className="min-h-screen bg-bg-dark">
      {/* Hero banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/30 via-bg-dark to-bg-dark" />
        <TopoLines className="opacity-60" />

        {/* Ambient */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent" />
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-forest/15 rounded-full blur-[80px]" />

        {/* Back link */}
        <Link
          href="/"
          className="absolute top-24 left-6 text-[10px] uppercase tracking-widest text-sand/40 hover:text-sand transition-colors flex items-center gap-2"
        >
          ← Back to Territories
        </Link>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`text-[9px] uppercase tracking-widest px-2 py-1 rounded-sm ${statusColors[territory.status]}`}
              >
                {statusLabels[territory.status]}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-sand/40">
                {territory.country} · {territory.biome}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl text-bone mb-2">
              {territory.name}
            </h1>
            <p className="text-sand/50 text-lg max-w-2xl">{territory.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="border-y border-sand/10 bg-bg-mid">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap items-center gap-8 md:gap-16">
            {[
              { label: "Stewards", value: territory.stewards },
              { label: "Sensors", value: territory.sensors },
              { label: "Area", value: territory.area },
              { label: "Bird Species", value: territory.environmental.birdCount },
              { label: "Air Quality", value: `${territory.environmental.airQuality}/100` },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-xl font-light text-sand">{stat.value}</div>
                <div className="text-[9px] uppercase tracking-widest text-sand/30">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left column — main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded border border-sand/10 bg-bg-mid"
            >
              <h2 className="font-serif text-2xl text-bone mb-4">About This Territory</h2>
              <p className="text-sand/50 leading-relaxed">{territory.longDescription}</p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  { label: "Location", value: territory.location },
                  { label: "Biome", value: territory.biome },
                  { label: "Protected Area", value: territory.area },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-[9px] uppercase tracking-widest text-sand/30 mb-1">
                      {item.label}
                    </div>
                    <div className="text-sm text-sand/70">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Environmental data */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <EnvironmentalPanel data={territory.environmental} />
            </motion.div>

            {/* Journal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <JournalFeed journals={territory.journals} />
            </motion.div>
          </div>

          {/* Right column — collectible + sponsor */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <CollectiblePreviewCard
                collectible={territory.collectible}
                territoryId={territory.id}
                sponsorPrice={territory.sponsorPrice}
              />
            </motion.div>

            {/* Sensor info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="p-5 rounded border border-sand/10 bg-bg-mid"
            >
              <h4 className="font-serif text-lg text-bone mb-4">Active Sensors</h4>
              <div className="space-y-2">
                {Array.from({ length: territory.sensors }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-forest pulse-glow" />
                    <span className="text-xs text-sand/50">
                      Sensor {String(i + 1).padStart(2, "0")} · Online
                    </span>
                    <span className="ml-auto text-[9px] text-sand/30">
                      {Math.floor(Math.random() * 10 + 1)}m ago
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Community */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="p-5 rounded border border-sand/10 bg-bg-mid"
            >
              <h4 className="font-serif text-lg text-bone mb-2">
                {territory.stewards} Stewards
              </h4>
              <p className="text-xs text-sand/40 mb-4">
                Guardians holding living records of this territory.
              </p>
              <div className="flex -space-x-2">
                {Array.from({ length: Math.min(8, territory.stewards) }).map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border border-bg-dark bg-gradient-to-br from-forest/40 to-leather/40 flex items-center justify-center"
                  >
                    <span className="text-[8px] text-sand/60">
                      {String.fromCharCode(65 + i)}
                    </span>
                  </div>
                ))}
                {territory.stewards > 8 && (
                  <div className="w-8 h-8 rounded-full border border-bg-dark bg-bg-dark flex items-center justify-center">
                    <span className="text-[8px] text-sand/40">+{territory.stewards - 8}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
