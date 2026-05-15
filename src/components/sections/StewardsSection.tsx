"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "I've supported conservation projects before, but never felt this connected to the land. Watching my collectible change with the seasons is something else.",
    name: "Elena M.",
    role: "Steward · Oaxaca Reserve",
    rank: "Ranger",
  },
  {
    quote:
      "The bioacoustic data updates are incredible. I can see when bird activity spikes after rain. It's like having a window into the forest.",
    name: "Carlos R.",
    role: "Steward · Amazon Node",
    rank: "Guardian",
  },
  {
    quote:
      "Finally, a way to support regenerative projects that doesn't feel like a donation form. This feels like ownership.",
    name: "Sofía L.",
    role: "Steward · Patagonia Station",
    rank: "Scout",
  },
];

const rankColors: Record<string, string> = {
  Scout: "text-sand/60 border-sand/20",
  Ranger: "text-copper border-copper/30",
  Guardian: "text-muted-orange border-muted-orange/30",
};

export default function StewardsSection() {
  return (
    <section id="stewards" className="relative py-32 bg-bg-dark overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-leather/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-copper/40" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
              The Community
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-bone mb-4">
            The Stewards
          </h2>
          <p className="text-sand/50 text-lg max-w-xl">
            131 people across 18 countries, holding living records of the territories they protect.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="p-6 rounded border border-sand/10 bg-bg-mid"
            >
              <p className="text-sand/60 text-sm leading-relaxed mb-6 italic font-serif">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sand text-sm font-medium">{t.name}</div>
                  <div className="text-sand/40 text-xs">{t.role}</div>
                </div>
                <span
                  className={`text-[9px] uppercase tracking-widest px-2 py-1 rounded-sm border ${rankColors[t.rank]}`}
                >
                  {t.rank}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rank system */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 rounded border border-sand/10 bg-bg-mid"
        >
          <h3 className="font-serif text-2xl text-bone mb-2">Steward Ranks</h3>
          <p className="text-sand/40 text-sm mb-8">
            Your rank evolves with your stewardship. Each tier unlocks new perks, access, and collectible traits.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { rank: "Scout", requirement: "1 sensor sponsored", color: "text-sand/60", border: "border-sand/20" },
              { rank: "Ranger", requirement: "3+ sensors · 3 months", color: "text-copper", border: "border-copper/30" },
              { rank: "Guardian", requirement: "5+ sensors · 6 months", color: "text-muted-orange", border: "border-muted-orange/30" },
              { rank: "Elder", requirement: "10+ sensors · 1 year", color: "text-yellow-400/80", border: "border-yellow-400/20" },
            ].map((item) => (
              <div
                key={item.rank}
                className={`p-4 rounded border ${item.border} bg-bg-dark/50`}
              >
                <div className={`text-sm font-medium mb-1 ${item.color}`}>{item.rank}</div>
                <div className="text-[10px] text-sand/30">{item.requirement}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
