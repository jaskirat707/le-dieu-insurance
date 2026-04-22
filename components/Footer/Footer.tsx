"use client";

import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-accent text-white pt-16 md:pt-32 pb-6 sm:pb-12 overflow-hidden relative">
      {/* Subtle dark overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/8 via-transparent to-black/15 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Grid Section */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12 md:mb-32">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2 md:col-span-2 lg:col-span-1 space-y-6 sm:space-y-8"
          >
            <a href="/" className="block group">
              <img
                src="/images/ledieu_combined_logo.png"
                alt="Le Dieu Insurance"
                className="h-13 w-auto object-contain brightness-125 contrast-110"
              />
            </a>
            <p className="text-white/60 text-xs sm:text-sm font-medium leading-relaxed max-w-sm">
              Since 2003, Le Dieu Insurance Brokers has been delivering expert
              risk management and tailored insurance architectures for India's
              leading industrial enterprises.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a
                href="https://www.linkedin.com/company/le-dieu-insurance-brokers-pvt-ltd"
                className="w-9 h-9 sm:w-10 sm:h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-accent active:bg-white active:text-accent active:scale-95 transition-all duration-300"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Links Columns */}
          {[
            {
              title: "Main Pages",
              links: [
                { text: "Home", href: "/" },
                { text: "About Us", href: "/about" },
                { text: "Services", href: "/services" },
                { text: "Solutions", href: "/solutions" },
                { text: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Specialization",
              links: [
                { text: "Risk Management", href: "/services" },
                { text: "Policy Placement", href: "/services" },
                { text: "Claims Excellence", href: "/services" },
                { text: "Industry Expertise", href: "/solutions" },
              ],
            },
          ].map((column, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
            >
              <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-widest mb-6 sm:mb-8 text-white">
                {column.title}
              </h4>
              <ul className="space-y-3 sm:space-y-4 text-white/60 text-xs sm:text-sm font-medium">
                {column.links.map((link) => (
                  <li key={link.text}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors duration-300 inline-block"
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Headquarters Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-widest mb-6 sm:mb-8 text-white">
              Headquarters
            </h4>
            <p className="text-white/60 text-[11px] sm:text-xs font-medium leading-relaxed">
              B-84, Sec-B, Shahpura, <br />
              Near. Lifeline Hospital,
              <br />
              Bhopal - 462016, Madhya Pradesh
            </p>
            <a
              href="tel:+917554294493"
              className="inline-flex items-center gap-2 mt-4 sm:mt-5 text-white text-xs sm:text-sm font-bold hover:text-white/80 transition-colors"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              +91 0755-4294493
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h4 className="text-[11px] sm:text-sm font-bold uppercase tracking-widest mb-6 sm:mb-8 text-white">
              Other Location
            </h4>
            <p className="text-white/60 text-[11px] sm:text-xs font-medium leading-relaxed">
              Delhi office
              <br />
              522, 523 A, Somdatt Chamber II,
              <br />
              Bikaji cama place New delhi - 110066
            </p>
            <a
              href="tel:011-41038988"
              className="inline-flex items-center gap-2 mt-4 sm:mt-5 text-white text-xs sm:text-sm font-bold hover:text-white/80 transition-colors"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              011-41038988
            </a>
          </motion.div>
        </div>

        {/* Big Footer Text */}
        {/* Big Footer Text with Shine */}
        <div className="relative left-0 w-full overflow-hidden select-none mt-12  sm:mt-24 mb-4 sm:mb-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center font-heading font-extrabold text-[18vw] sm:text-[23vw] whitespace-nowrap leading-[1.1] tracking-tighter"
          >
            <span className="relative inline-block text-white/30 bg-clip-text hover:text-white/70 transition-colors duration-500 cursor-default">
              Le Dieu
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent bg-[length:200%_100%] bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["100% 0", "-100% 0"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                Le Dieu
              </motion.span>
            </span>
          </motion.div>
        </div>
        <div className="w-full h-px bg-white/15 my-6 sm:my-8" />

        <div className="flex flex-col items-center justify-center text-white/40 text-[10px] sm:text-[11px] uppercase tracking-widest gap-2 relative z-10 font-bold text-center">
          <div>Copyright © 2026 Le Dieu Insurance All Right Reserved</div>
          <div>
            Designed by{" "}
            <a
              href="https://brandingyou.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white transition-colors"
            >
              Branding You
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
