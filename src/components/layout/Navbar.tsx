"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bg-dark/90 backdrop-blur-md border-b border-sand/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-6 h-6 relative">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 2L2 7L12 12L22 7L12 2Z"
                  stroke="#B87333"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="#B87333"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  opacity="0.5"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="#B87333"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  opacity="0.75"
                />
              </svg>
            </div>
            <span className="font-serif text-lg text-sand tracking-wide group-hover:text-bone transition-colors">
              Frontier
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/#territories"
              className="text-xs uppercase tracking-widest text-sand/50 hover:text-sand transition-colors"
            >
              Territories
            </Link>
            <Link
              href="/#how-it-works"
              className="text-xs uppercase tracking-widest text-sand/50 hover:text-sand transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/#stewards"
              className="text-xs uppercase tracking-widest text-sand/50 hover:text-sand transition-colors"
            >
              Stewards
            </Link>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block text-xs uppercase tracking-widest text-sand/50 hover:text-sand transition-colors">
              Connect Wallet
            </button>
            <Link
              href="/#territories"
              className="px-4 py-2 text-xs uppercase tracking-widest border border-copper/60 text-copper hover:bg-copper hover:text-bg-dark transition-all duration-300 rounded-sm"
            >
              Become a Steward
            </Link>
            {/* Mobile menu button */}
            <button
              className="md:hidden text-sand/60 hover:text-sand"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                {menuOpen ? (
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                ) : (
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 bg-bg-dark/95 backdrop-blur-md border-b border-sand/10 md:hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              <Link
                href="/#territories"
                className="text-sm uppercase tracking-widest text-sand/60 hover:text-sand"
                onClick={() => setMenuOpen(false)}
              >
                Territories
              </Link>
              <Link
                href="/#how-it-works"
                className="text-sm uppercase tracking-widest text-sand/60 hover:text-sand"
                onClick={() => setMenuOpen(false)}
              >
                How It Works
              </Link>
              <Link
                href="/#stewards"
                className="text-sm uppercase tracking-widest text-sand/60 hover:text-sand"
                onClick={() => setMenuOpen(false)}
              >
                Stewards
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
