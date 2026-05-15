"use client";

import { motion } from "framer-motion";
import { CollectiblePreview, rarityColors } from "@/lib/data";
import Link from "next/link";

interface CollectiblePreviewCardProps {
  collectible: CollectiblePreview;
  territoryId: string;
  sponsorPrice: number;
}

export default function CollectiblePreviewCard({
  collectible,
  territoryId,
  sponsorPrice,
}: CollectiblePreviewCardProps) {
  return (
    <div className="p-6 rounded border border-copper/20 bg-bg-mid relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-copper/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center gap-2 mb-4">
        <div className="h-px flex-1 bg-copper/20" />
        <span className="text-[9px] uppercase tracking-widest text-copper/60">
          Your Collectible
        </span>
        <div className="h-px flex-1 bg-copper/20" />
      </div>

      {/* Collectible art preview */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative mx-auto w-40 h-40 mb-6"
      >
        {/* Collectible visual */}
        <div className="w-full h-full rounded border border-copper/30 bg-gradient-to-br from-bg-dark via-forest/20 to-bg-dark flex items-center justify-center relative overflow-hidden">
          {/* Background pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 160 160">
            <path d="M0,40 Q40,20 80,40 Q120,60 160,40" fill="none" stroke="#B87333" strokeWidth="0.5" />
            <path d="M0,80 Q40,60 80,80 Q120,100 160,80" fill="none" stroke="#B87333" strokeWidth="0.5" />
            <path d="M0,120 Q40,100 80,120 Q120,140 160,120" fill="none" stroke="#B87333" strokeWidth="0.5" />
            <circle cx="80" cy="80" r="30" fill="none" stroke="#2D4A2D" strokeWidth="0.5" />
            <circle cx="80" cy="80" r="20" fill="none" stroke="#2D4A2D" strokeWidth="0.5" />
          </svg>

          {/* Center icon */}
          <div className="relative z-10 text-center">
            <div className="text-4xl text-copper/60 mb-1">◈</div>
            <div className="text-[8px] uppercase tracking-widest text-sand/40">
              Stage {collectible.evolutionStage}/{collectible.maxStages}
            </div>
          </div>

          {/* Corner marks */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-copper/30" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-copper/30" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-copper/30" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-copper/30" />
        </div>
      </motion.div>

      {/* Collectible info */}
      <div className="text-center mb-4">
        <div className={`text-[10px] uppercase tracking-widest mb-1 ${rarityColors[collectible.rarity]}`}>
          {collectible.rarity}
        </div>
        <h4 className="font-serif text-lg text-bone">{collectible.name}</h4>
        <p className="text-[10px] text-sand/40 mt-0.5">{collectible.edition}</p>
      </div>

      {/* Evolution stages */}
      <div className="flex items-center gap-1 justify-center mb-4">
        {Array.from({ length: collectible.maxStages }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all ${
              i < collectible.evolutionStage ? "bg-copper" : "bg-sand/10"
            }`}
          />
        ))}
      </div>
      <p className="text-[9px] text-center text-sand/30 mb-5">
        Evolves with environmental activity
      </p>

      {/* Traits preview */}
      <div className="space-y-1.5 mb-6">
        {collectible.traits.slice(0, 4).map((trait) => (
          <div key={trait.trait_type} className="flex justify-between items-center">
            <span className="text-[10px] text-sand/30">{trait.trait_type}</span>
            <span className="text-[10px] text-sand/60">{trait.value}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <Link
        href={`/sponsor/${territoryId}`}
        className="block w-full py-3 text-center text-xs uppercase tracking-widest bg-copper text-bg-dark hover:bg-muted-orange transition-all duration-300 rounded-sm font-medium"
      >
        Sponsor · ${sponsorPrice} USDC
      </Link>
    </div>
  );
}
