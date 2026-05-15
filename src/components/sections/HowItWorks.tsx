"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Choose a Territory",
    description:
      "Explore active territories across LATAM. Each one has live environmental data, sensor activity, and a community of stewards.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Sponsor a Sensor",
    description:
      "Support a bioacoustic station, weather node, or ecological sensor. Pay in USDC on Base — no crypto knowledge required.",
    icon: "⬡",
  },
  {
    number: "03",
    title: "Receive Your Collectible",
    description:
      "A living digital collectible is minted to your wallet via Rare Protocol. It carries your territory's environmental data as traits.",
    icon: "◈",
  },
  {
    number: "04",
    title: "Watch It Evolve",
    description:
      "Your collectible updates as the ecosystem changes — rainfall, bird activity, seasonal shifts. It's a living record of the land.",
    icon: "◇",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 bg-bg-mid overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-bg-mid to-bg-dark" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-copper/40" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
              The Process
            </span>
            <div className="h-px w-8 bg-copper/40" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-bone mb-4">
            How Stewardship Works
          </h2>
          <p className="text-sand/50 text-lg max-w-xl mx-auto">
            Four steps from visitor to guardian. Ethereum stays invisible.
            The land stays visible.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative p-6 rounded border border-sand/10 bg-bg-dark/50 hover:border-copper/20 transition-all duration-300 group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 w-6 h-px bg-sand/10 z-10" />
              )}

              <div className="text-3xl mb-4 text-sand/20 group-hover:text-copper/40 transition-colors">
                {step.icon}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-copper/50 mb-2">
                {step.number}
              </div>
              <h3 className="font-serif text-xl text-bone mb-3">{step.title}</h3>
              <p className="text-sand/40 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sand/30 text-sm">
            Powered by{" "}
            <span className="text-copper/60">Rare Protocol</span> on{" "}
            <span className="text-atmo-blue/60">Base</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
