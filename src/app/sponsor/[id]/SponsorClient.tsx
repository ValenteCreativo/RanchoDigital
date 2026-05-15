"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Territory, rarityColors } from "@/lib/data";
import TopoLines from "@/components/ui/TopoLines";

type Step = "review" | "wallet" | "minting" | "success";

interface Props {
  territory: Territory;
}

export default function SponsorClient({ territory }: Props) {
  const [step, setStep] = useState<Step>("review");
  const [txHash] = useState("0x7f3a...c4b2");

  const handleConnectWallet = () => {
    setTimeout(() => setStep("minting"), 800);
    setTimeout(() => setStep("success"), 3800);
  };

  return (
    <main className="min-h-screen bg-bg-dark flex items-center justify-center relative overflow-hidden">
      <TopoLines className="opacity-30" />
      <div className="absolute inset-0 bg-gradient-radial from-forest/10 via-transparent to-transparent" />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-6 py-24">
        {/* Back */}
        <Link
          href={`/territory/${territory.id}`}
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-sand/40 hover:text-sand transition-colors mb-8"
        >
          ← {territory.name}
        </Link>

        <AnimatePresence mode="wait">
          {/* Step 1: Review */}
          {step === "review" && (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="h-px w-8 bg-copper/40" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
                  Sponsor a Sensor
                </span>
              </div>
              <h1 className="font-serif text-4xl text-bone mb-2">
                Become a Steward
              </h1>
              <p className="text-sand/50 mb-8">
                Your support funds sensor maintenance and generates a living collectible
                tied to this territory.
              </p>

              {/* Order summary */}
              <div className="p-6 rounded border border-sand/10 bg-bg-mid mb-6">
                <h3 className="text-[10px] uppercase tracking-widest text-sand/40 mb-4">
                  Order Summary
                </h3>

                <div className="flex items-start gap-4 mb-6">
                  {/* Collectible preview */}
                  <div className="w-16 h-16 rounded border border-copper/20 bg-gradient-to-br from-bg-dark via-forest/20 to-bg-dark flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl text-copper/50">◈</span>
                  </div>
                  <div>
                    <div className={`text-[9px] uppercase tracking-widest mb-0.5 ${rarityColors[territory.collectible.rarity]}`}>
                      {territory.collectible.rarity}
                    </div>
                    <div className="font-serif text-lg text-bone">{territory.collectible.name}</div>
                    <div className="text-xs text-sand/40">{territory.collectible.edition}</div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {[
                    { label: "Sensor Sponsorship", value: `$${territory.sponsorPrice} USDC` },
                    { label: "Network Fee", value: "~$0.01" },
                    { label: "Minting Fee", value: "Free" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between">
                      <span className="text-sm text-sand/40">{item.label}</span>
                      <span className="text-sm text-sand/70">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-sand/10 flex justify-between">
                  <span className="text-sm font-medium text-sand">Total</span>
                  <span className="text-lg font-light text-copper">
                    ${territory.sponsorPrice} USDC
                  </span>
                </div>
              </div>

              {/* What you get */}
              <div className="p-5 rounded border border-sand/10 bg-bg-mid mb-6">
                <h3 className="text-[10px] uppercase tracking-widest text-sand/40 mb-3">
                  What You Receive
                </h3>
                <div className="space-y-2">
                  {[
                    "Living collectible minted to your wallet",
                    "Environmental data as NFT traits",
                    "Collectible evolves with the ecosystem",
                    "Steward rank and community access",
                    "Ranger journal updates",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="text-copper/60 text-xs">◎</span>
                      <span className="text-sm text-sand/60">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep("wallet")}
                className="w-full py-4 bg-copper text-bg-dark text-xs uppercase tracking-widest font-medium hover:bg-muted-orange transition-all duration-300 rounded-sm"
              >
                Continue to Payment
              </button>
            </motion.div>
          )}

          {/* Step 2: Wallet */}
          {step === "wallet" && (
            <motion.div
              key="wallet"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="h-px w-8 bg-copper/40" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
                  Connect & Pay
                </span>
              </div>
              <h1 className="font-serif text-4xl text-bone mb-2">
                Connect Your Wallet
              </h1>
              <p className="text-sand/50 mb-8">
                Use any wallet or sign in with email. Ethereum stays invisible.
              </p>

              <div className="space-y-3 mb-6">
                {[
                  { name: "Continue with Email", icon: "✉", primary: true },
                  { name: "MetaMask", icon: "🦊", primary: false },
                  { name: "Coinbase Wallet", icon: "◎", primary: false },
                  { name: "WalletConnect", icon: "⬡", primary: false },
                ].map((wallet) => (
                  <button
                    key={wallet.name}
                    onClick={handleConnectWallet}
                    className={`w-full flex items-center gap-3 px-5 py-4 rounded border transition-all duration-300 ${
                      wallet.primary
                        ? "border-copper/40 bg-copper/10 hover:bg-copper/20 text-sand"
                        : "border-sand/10 bg-bg-mid hover:border-sand/20 text-sand/60 hover:text-sand"
                    }`}
                  >
                    <span className="text-lg">{wallet.icon}</span>
                    <span className="text-sm">{wallet.name}</span>
                    {wallet.primary && (
                      <span className="ml-auto text-[9px] uppercase tracking-widest text-copper/60">
                        Recommended
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <p className="text-[10px] text-center text-sand/30">
                Powered by Privy · Your keys, your collectible
              </p>
            </motion.div>
          )}

          {/* Step 3: Minting */}
          {step === "minting" && (
            <motion.div
              key="minting"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="mb-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 mx-auto mb-6 border border-copper/30 rounded-full flex items-center justify-center"
                >
                  <span className="text-2xl text-copper/60">◈</span>
                </motion.div>
                <h2 className="font-serif text-3xl text-bone mb-2">Minting Your Collectible</h2>
                <p className="text-sand/50">
                  Uploading environmental data to IPFS and minting via Rare Protocol...
                </p>
              </div>

              <div className="p-6 rounded border border-sand/10 bg-bg-mid text-left space-y-3">
                {[
                  { label: "Uploading metadata to IPFS", done: true },
                  { label: "Confirming transaction on Base", done: true },
                  { label: "Minting via Rare Protocol", done: false },
                  { label: "Updating environmental traits", done: false },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        item.done
                          ? "border-forest bg-forest/20"
                          : "border-sand/20"
                      }`}
                    >
                      {item.done && <span className="text-[8px] text-forest">✓</span>}
                    </div>
                    <span className={`text-sm ${item.done ? "text-sand/60" : "text-sand/30"}`}>
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 mx-auto mb-6 border border-copper/40 rounded-full flex items-center justify-center bg-copper/10"
              >
                <span className="text-3xl text-copper">◈</span>
              </motion.div>

              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="h-px w-8 bg-copper/40" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
                  Minted
                </span>
                <div className="h-px w-8 bg-copper/40" />
              </div>

              <h1 className="font-serif text-4xl text-bone mb-2">
                You&apos;re a Steward
              </h1>
              <p className="text-sand/50 mb-8">
                Your living collectible has been minted. It will evolve as the ecosystem changes.
              </p>

              {/* Collectible card */}
              <div className="p-6 rounded border border-copper/20 bg-bg-mid mb-6 text-left">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded border border-copper/30 bg-gradient-to-br from-bg-dark via-forest/20 to-bg-dark flex items-center justify-center">
                    <span className="text-2xl text-copper/60">◈</span>
                  </div>
                  <div>
                    <div className={`text-[9px] uppercase tracking-widest mb-0.5 ${rarityColors[territory.collectible.rarity]}`}>
                      {territory.collectible.rarity}
                    </div>
                    <div className="font-serif text-xl text-bone">{territory.collectible.name}</div>
                    <div className="text-xs text-sand/40">{territory.collectible.edition}</div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {territory.collectible.traits.map((trait) => (
                    <div key={trait.trait_type} className="flex justify-between">
                      <span className="text-[10px] text-sand/30">{trait.trait_type}</span>
                      <span className="text-[10px] text-sand/60">{trait.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-sand/10">
                  <div className="text-[9px] text-sand/30">
                    Transaction: <span className="text-sand/50 font-mono">{txHash}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/territory/${territory.id}`}
                  className="flex-1 py-3 text-center text-xs uppercase tracking-widest border border-sand/20 text-sand/60 hover:border-sand/40 hover:text-sand transition-all rounded-sm"
                >
                  View Territory
                </Link>
                <Link
                  href="/"
                  className="flex-1 py-3 text-center text-xs uppercase tracking-widest bg-copper text-bg-dark hover:bg-muted-orange transition-all rounded-sm font-medium"
                >
                  Explore More
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step indicator */}
        {step !== "success" && step !== "minting" && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {(["review", "wallet"] as Step[]).map((s) => (
              <div
                key={s}
                className={`h-1 rounded-full transition-all duration-300 ${
                  s === step ? "w-8 bg-copper" : "w-4 bg-sand/20"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
