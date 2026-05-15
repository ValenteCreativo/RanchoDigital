"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative py-16 bg-bg-dark border-t border-sand/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#B87333" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M2 17L12 22L22 17" stroke="#B87333" strokeWidth="1.5" strokeLinejoin="round" opacity="0.5" />
                <path d="M2 12L12 17L22 12" stroke="#B87333" strokeWidth="1.5" strokeLinejoin="round" opacity="0.75" />
              </svg>
              <span className="font-serif text-lg text-sand">Frontier</span>
            </div>
            <p className="text-sand/40 text-sm leading-relaxed max-w-xs">
              Onchain patronage infrastructure for the regenerative frontier.
              Support ecosystems. Receive living records.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="text-[10px] uppercase tracking-widest text-sand/30 mb-4">Platform</div>
            <div className="flex flex-col gap-2">
              {["Territories", "How It Works", "Stewards", "Collectibles"].map((link) => (
                <Link
                  key={link}
                  href={`/#${link.toLowerCase().replace(" ", "-")}`}
                  className="text-sm text-sand/40 hover:text-sand transition-colors"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-widest text-sand/30 mb-4">Protocol</div>
            <div className="flex flex-col gap-2">
              {[
                { label: "Rare Protocol", href: "#" },
                { label: "Base Network", href: "#" },
                { label: "IPFS Storage", href: "#" },
                { label: "Open Meteo", href: "#" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-sand/40 hover:text-sand transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-sand/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-widest text-sand/20">
            © 2026 Frontier · Onchain Patronage Infrastructure
          </p>
          <p className="text-[10px] text-sand/20">
            Built on{" "}
            <span className="text-copper/40">Rare Protocol</span> ·{" "}
            <span className="text-atmo-blue/40">Base</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
