"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import NavBar from "@/components/NavBar/NavBar";
import Footer from "@/components/Footer/Footer";
import CTA from "@/components/CTA/CTA";
import PageHero from "@/components/PageHero";
import ScrollProgress from "@/components/Services/ScrollProgress/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";

const FactoryIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 20h20" />
    <path d="M3 20v-8l10-4v4l7-3v11" />
    <path d="M8 12v3" />
    <path d="M11 12v3" />
    <path d="M14 12v3" />
    <path d="M17 12v3" />
  </svg>
);

const ShipIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 18h18" />
    <path d="M5 18l2-6h10l2 6" />
    <path d="M12 6v6" />
    <path d="M9 9h6" />
  </svg>
);

const GlobeIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a15 15 0 0 1 0 18" />
    <path d="M12 3a15 15 0 0 0 0 18" />
  </svg>
);

const AlertIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
    <path d="M10 3l-7 12a2 2 0 0 0 1.7 3h14.6a2 2 0 0 0 1.7-3l-7-12a2 2 0 0 0-3.4 0z" />
  </svg>
);

const UsersIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="9" cy="7" r="3" />
    <circle cx="17" cy="9" r="2" />
    <path d="M2 20c0-3 3-5 7-5s7 2 7 5" />
    <path d="M14 20c0-2 2-4 5-4" />
  </svg>
);

const EmployerBenefitIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 44 44"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Briefcase body */}
    <rect x="2" y="18" width="40" height="24" rx="4" />
    {/* Briefcase handle */}
    <path d="M14 18v-6a8 8 0 0 1 16 0v6" />
    {/* Center divider */}
    <line x1="2" y1="30" x2="42" y2="30" strokeOpacity="0.4" />
    {/* Star */}
    <path
      d="M22 22 l2.4 7.2h7.6l-6.2 4.5 2.4 7.2L22 37l-6.2 4.9 2.4-7.2-6.2-4.5h7.6z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

const GearIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a7.9 7.9 0 0 0 .1-2l2-1.5-2-3.5-2.3 1a7.9 7.9 0 0 0-1.7-1L13 3h-2l-.5 2.9a7.9 7.9 0 0 0-1.7 1l-2.3-1-2 3.5 2 1.5a7.9 7.9 0 0 0 0 2l-2 1.5 2 3.5 2.3-1a7.9 7.9 0 0 0 1.7 1L11 21h2l.5-2.9a7.9 7.9 0 0 0 1.7-1l2.3 1 2-3.5-2-1.5z" />
  </svg>
);

const CraneIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 22h18" />
    <path d="M6 22V5l12 4v3" />
    <path d="M9 22V7l4 2v3" />
    <path d="M5 10l4-2" />
    <path d="M17 12v10" />
    <path d="M12 22v-8" />
    <path d="M18 9l3 1" />
  </svg>
);

const BoltIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const StethoscopeIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 12v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    <path d="M12 16v4" />
    <path d="M8 20h8" />
    <path d="M3 5h4v1.4a3 3 0 0 1-3 3H3z" />
    <path d="M21 5h-4v1.4a3 3 0 0 0 3 3h1z" />
  </svg>
);

const BedIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 4v16" />
    <path d="M2 8h18a2 2 0 0 1 2 2v10" />
    <path d="M2 17h20" />
    <path d="M6 8v9" />
  </svg>
);

const industrySolutions = [
  {
    id: "heavy-industries",
    title: "Heavy Industries",
    subtitle: "Operational Risk Environment",
    icon: <FactoryIcon />,
    description: (
      <>
        Manufacturing and heavy industry operations run on continuous production
        cycles where even minor disruptions can escalate into significant
        financial impact. Risk exposure spans machinery failure, process
        interruptions, and dependency on critical equipment.
        <br />
        <br />
        <span className="font-semibold block">Business Continuity Support</span>
        <span className="font-semibold">
          Coverage is structured to ensure financial stability during downtime,
          helping businesses manage production loss, recovery timelines, and
          operational setbacks.
        </span>
      </>
    ),
    features: [
      {
        icon: <BoltIcon />,
        title: "Production Downtime Impact",
        text: "Financial protection against income loss due to halted operations.",
      },
      {
        icon: <FactoryIcon />,
        title: "Critical Equipment Dependency",
        text: "Risk coverage aligned to machinery-intensive environments.",
      },
    ],
    image: "/images/solutions-heavy-industries.png",
  },
  {
    id: "mega-projects",
    title: "Mega Projects",
    subtitle: "Project Risk Management",
    icon: <CraneIcon />,
    description:
      "Construction and infrastructure projects face risks at every stage, from material damage on-site to delays that affect timelines. Coverage is structured to protect contract works, site risks, and financial losses due to delays such as delay in start-up.This helps keep projects financially secure even when execution risks arise.",
    features: [
      {
        icon: <CraneIcon />,
        title: "Contract Works Cover",
        text: "Coverage for construction and erection risks during project execution.",
      },
      {
        icon: <AlertIcon />,
        title: "Delay in Start-Up",
        text: "Coverage for financial losses when project completion is delayed.",
      },
    ],
    image: "/images/solutions-mega-projects.png",
  },
  {
    id: "marine-transit",
    title: "Marine and Transit",
    subtitle: "Cargo and Vessel Risk",
    icon: <ShipIcon />,
    description:
      "Goods in transit are exposed to damage, loss, and delays across sea, air, and land routes. Coverage includes marine cargo insurance, inland transit, and marine hull protection for vessels and equipment. This ensures goods and shipments are protected throughout the journey.",
    features: [
      {
        icon: <ShipIcon />,
        title: "Marine Transit",
        text: "Coverage for goods in transit across sea, air, rail, and road.",
      },
      {
        icon: <GearIcon />,
        title: "Marine Hull",
        text: "Coverage for physical damage to vessels and onboard machinery.",
      },
    ],
    image: "/images/marine.jpeg",
  },
  {
    id: "trade-credit",
    title: "Trade and Credit",
    subtitle: "Receivables Protection",
    icon: <GlobeIcon />,
    description:
      "Businesses extending credit in trade face the risk of delayed or defaulted payments. Coverage protects against non-payment by buyers, export risks, and disruptions caused by political events. This helps maintain cash flow even when counterparties fail to pay.",
    features: [
      {
        icon: <GlobeIcon />,
        title: "Export and Domestic Credit",
        text: "Coverage against non-payment risks in domestic and international trade.",
      },
      {
        icon: <AlertIcon />,
        title: "Political Risk",
        text: "Coverage for losses arising from geopolitical or regulatory disruptions.",
      },
    ],
    image: "/images/Trade-Credit-pic.jpeg",
  },
  {
    id: "power-energy",
    title: "Power and Energy",
    subtitle: "Energy Sector Risk",
    icon: <BoltIcon />,
    description:
      "Power plants and energy infrastructure operate with high-value equipment and continuous output expectations. Coverage is designed to protect generation assets, manage breakdown risks, and address interruptions in supply, including renewable installations.",
    features: [
      {
        icon: <BoltIcon />,
        title: "Generation Asset Cover",
        text: "Coverage for power plants, equipment, and distribution infrastructure.",
      },
      {
        icon: <FactoryIcon />,
        title: "Renewable Energy",
        text: "Coverage for solar, wind, and other renewable installations.",
      },
    ],
    image: "/images/solutions-power-energy.png",
  },
  {
    id: "corporate-liability",
    title: "Corporate Liability",
    subtitle: "Liability Risk Management",
    icon: <BriefcaseIcon />,
    description:
      "Businesses today face legal risks from clients, regulators, employees, and investors. Coverage is structured to address professional liability, management decisions, crime-related losses such as employee fraud, and securities-related risks including public offerings (POSI). This ensures protection against claims that can impact both finances and reputation.",
    features: [
      {
        icon: <BriefcaseIcon />,
        title: "Directors and Officers Liability",
        text: "Coverage for company leadership against claims arising from decisions and governance.",
      },
      {
        icon: <AlertIcon />,
        title: "Professional Indemnity",
        text: "Coverage for claims arising from errors or omissions in services provided.",
      },
    ],
    image: "/images/corporate-liability.png",
  },
  {
    id: "property-engineering",
    title: "Property and Engineering",
    subtitle: "Comprehensive Asset & Risk Coverage",
    icon: <GearIcon />,
    description: (
      <>
        Designed to protect physical infrastructure and operational assets, this
        segment covers risks ranging from fire and accidental damage to complex
        engineering failures and breakdowns.
        <br />
        <br />
        <span className="font-semibold block">Structured Risk Solutions</span>
        <span className="font-semibold">
          Policies are tailored to cover both asset value and the financial
          impact of operational interruptions across industrial setups.
        </span>
      </>
    ),
    features: [
      {
        icon: <AlertIcon />,
        title: "Fire and Special Perils / Property All Risk",
        text: "Coverage for buildings, plant, and assets against fire, natural events, and accidental damage.",
      },
      {
        icon: <GearIcon />,
        title: "Machinery Breakdown",
        text: "Coverage for sudden and unforeseen equipment failures, including repair and replacement costs.",
      },
    ],
    image: "/images/Property-engineering-pic.jpeg",
  },
  {
    id: "casualty-liability",
    title: "Casualty and Liability",
    subtitle: "Third-Party Risk",
    icon: <AlertIcon />,
    description:
      "Day-to-day operations can lead to third-party injury, property damage, or legal claims. Coverage includes public liability, commercial general liability, employee-related risks, and exposures arising from operational incidents. This helps businesses handle claims without financial strain.",
    features: [
      {
        icon: <AlertIcon />,
        title: "Public Liability / Commercial General Liability",
        text: "Coverage for third-party injury, damage, and operational liabilities.",
      },
      {
        icon: <UsersIcon />,
        title: "Workmen Compensation",
        text: "Coverage for employee-related injury and statutory compensation obligations.",
      },
    ],
    image: "/images/casualty-liability.jpeg",
  },
  {
    id: "employee-benefits",
    title: "Employee Benefits",
    subtitle: "Workforce Protection",
    icon: <UsersIcon />,
    description:
      "Employee health and safety directly impact business continuity. Coverage includes group health insurance and personal accident protection to support employees during medical or accidental events. This helps organizations manage both employee welfare and associated costs.",
    features: [
      {
        icon: <StethoscopeIcon />,
        title: "Group Health Insurance",
        text: "Coverage for employee hospitalization and treatment expenses.",
      },
      {
        icon: <AlertIcon />,
        title: "Group Personal Accident",
        text: "Coverage for accidental injury, disability, or loss of life.",
      },
    ],
    image: "/images/Employee-benefits-pic.jpeg",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    subtitle: "Clinical Risk Management",
    icon: <StethoscopeIcon />,
    description:
      "Healthcare providers face risks related to treatment, equipment, and patient safety. Coverage addresses medical malpractice claims and breakdown of critical medical equipment. This ensures continuity of care and protection against liability.",
    features: [
      {
        icon: <StethoscopeIcon />,
        title: "Medical Malpractice",
        text: "Coverage for claims arising from medical negligence or errors.",
      },
      {
        icon: <GearIcon />,
        title: "Equipment Breakdown",
        text: "Coverage for failure of diagnostic and medical equipment.",
      },
    ],
    image: "/images/healthcare.jpg.jpeg",
  },
  {
    id: "hospitality",
    title: "Hospitality Industry",
    subtitle: "Hospitality Risk Coverage",
    icon: <BedIcon />,
    description:
      "Hotels and hospitality businesses depend on property conditions and guest safety. Coverage includes property all risk protection and liability for guest-related incidents. This helps safeguard both physical assets and service-related exposures.",
    features: [
      {
        icon: <BedIcon />,
        title: "Property All Risk",
        text: "Coverage for hotels and hospitality assets against fire and accidental damage.",
      },
      {
        icon: <UsersIcon />,
        title: "Guest Liability",
        text: "Coverage for incidents involving guest injury or property damage.",
      },
    ],
    image: "/images/solutions-hospitality.png",
  },
];

export default function SolutionsPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(
    "manufacturing",
  );
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <SmoothScroll>
      <NavBar />
      <PageTransition>
        <div className="min-h-screen bg-white text-primary selection:bg-primary selection:text-white">
          <ScrollProgress />

          <PageHero
            title="Solutions"
            subtitle="Bespoke risk transfer mechanisms for the industries that power India's economy."
            breadcrumb="Solutions"
            backgroundImage="/images/Solution-Top.jpeg"
          />

          {/* Section Header */}
          <section className="pt-10 md:pt-20 pb-0 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 relative z-10">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16 md:mb-24">
                <div className="max-w-2xl">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-4 mb-4 md:mb-8"
                  >
                    <span className="text-sm font-extrabold tracking-[0.3em] text-accent uppercase">
                      Industry Focus
                    </span>
                  </motion.div>
                  <div className="overflow-hidden">
                    <motion.h2
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="text-4xl sm:text-5xl md:text-[64px] font-heading font-extrabold text-primary tracking-tight leading-[1.15]"
                    >
                      Sector-Specific
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-accent font-bold">
                        Risk Architecture
                      </span>
                    </motion.h2>
                  </div>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-500 font-medium leading-relaxed text-sm md:text-base max-w-md border-l-2 border-primary/20 pl-8"
                >
                  Every industry faces a different set of risks, depending on
                  how it operates on the ground. Our approach aligns coverage
                  with real business exposures, so protection is relevant when
                  something actually goes wrong. The focus is on making
                  insurance work in practical situations, not just on paper.
                </motion.p>
              </div>
            </div>
          </section>

          {/* Premium Vertical Accordion Solutions */}
          <section
            ref={sectionRef}
            className="pb-12 md:pb-24 bg-white relative overflow-hidden"
          >
            {/* Parallax background decoration */}
            <motion.div
              style={{ y: bgY }}
              className="absolute -top-[20%] -bottom-[20%] right-0 w-[40vw] bg-accent/[0.02] rounded-full blur-[150px] pointer-events-none"
            />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
              <div className="max-w-7xl mx-auto">
                {industrySolutions.map((solution, index) => {
                  const isActive = activeCategory === solution.id;

                  return (
                    <motion.div
                      key={solution.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{
                        delay: index * 0.05,
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`border-b border-gray-100 transition-all duration-700 ${isActive ? "pb-20 pt-10" : "py-8"}`}
                    >
                      <button
                        onClick={() =>
                          setActiveCategory(
                            activeCategory === solution.id ? null : solution.id,
                          )
                        }
                        className="w-full flex items-center justify-between group text-left"
                      >
                        <div className="flex items-center gap-4 md:gap-6">
                          <div className="flex items-center gap-4 md:gap-6">
                            <motion.div
                              animate={{
                                scale: isActive ? 1 : 0.9,
                                opacity: isActive ? 1 : 0,
                                width: isActive ? "auto" : 0,
                              }}
                              transition={{ duration: 0.5 }}
                              className="text-accent hidden md:block overflow-hidden"
                            >
                              {solution.icon}
                            </motion.div>
                            <h2
                              className={`text-3xl md:text-7xl font-bold tracking-tighter transition-all duration-700 ${isActive ? "text-primary" : "text-gray-900/65 group-hover:text-primary group-hover:translate-x-4"}`}
                            >
                              {solution.title}
                            </h2>
                          </div>
                        </div>
                        <motion.div
                          animate={{
                            rotate: isActive ? 45 : 0,
                            backgroundColor: isActive ? "#000000" : "#ffffff",
                          }}
                          transition={{
                            duration: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-gray-100 flex items-center justify-center flex-shrink-0"
                        >
                          <svg
                            className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-500 ${isActive ? "text-white" : "text-primary"}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.8,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="relative grid lg:grid-cols-2 gap-8 md:gap-12 pt-8 md:pt-16 pb-8 md:pb-12">
                              {/* Left Column */}
                              <div className="flex flex-col justify-between h-full">
                                <div>
                                  <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      delay: 0.2,
                                      duration: 0.8,
                                      ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="flex items-center gap-4 mb-8"
                                  >
                                    <span className="text-white text-sm font-extrabold uppercase tracking-[0.3em]">
                                      {solution.subtitle}
                                    </span>
                                  </motion.div>

                                  <motion.h3
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      delay: 0.3,
                                      duration: 0.8,
                                      ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="text-base md:text-xl text-primary font-bold leading-[1.6] mb-10 tracking-tight max-w-lg"
                                  >
                                    {solution.description}
                                  </motion.h3>
                                </div>

                                <motion.div
                                  initial={{ opacity: 0, y: 30 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    delay: 0.4,
                                    duration: 0.8,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                >
                                  {solution.features.map((feature, fi) => (
                                    <motion.div
                                      key={fi}
                                      initial={{ opacity: 0, y: 20 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{
                                        delay: 0.5 + fi * 0.1,
                                        duration: 0.6,
                                        ease: [0.16, 1, 0.3, 1],
                                      }}
                                      whileHover={{
                                        y: -4,
                                        transition: { duration: 0.3 },
                                      }}
                                      className="p-6 md:p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-accent/30 hover:bg-white transition-all duration-500 group/item hover:shadow-xl"
                                    >
                                      <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center mb-5 group-hover/item:bg-accent group-hover/item:text-white group-hover/item:border-accent transition-all duration-500 text-primary">
                                        {feature.icon}
                                      </div>
                                      <h4 className="text-xl font-bold text-primary mb-2 tracking-tight">
                                        {feature.title}
                                      </h4>
                                      <p className="text-gray-500 text-sm leading-relaxed font-medium">
                                        {feature.text}
                                      </p>
                                    </motion.div>
                                  ))}
                                </motion.div>
                              </div>

                              {/* Right Column: Image */}
                              <div className="relative h-full">
                                <motion.div
                                  initial={{ scale: 0.9, opacity: 0, y: 30 }}
                                  animate={{ scale: 1, opacity: 1, y: 0 }}
                                  transition={{
                                    delay: 0.3,
                                    duration: 1.2,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="relative group/img h-full"
                                >
                                  <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden aspect-[16/9] lg:aspect-auto lg:h-full shadow-2xl">
                                    <motion.img
                                      initial={{ scale: 1.1 }}
                                      animate={{ scale: 1 }}
                                      transition={{
                                        duration: 1.5,
                                        ease: [0.16, 1, 0.3, 1],
                                      }}
                                      src={solution.image}
                                      alt={solution.title}
                                      className={`w-full h-full object-cover transition-transform duration-[2s] group-hover/img:scale-105
                                     ${
                                      solution.title === "Trade and Credit"
                                        ? "object-[0%_center]"
                                        : solution.title === "Casualty and Liability"
                                        ? "object-[center_80%]"
                                        : "object-center"
                                     }`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                                    {/* Bottom overlay content */}
                                    <motion.div
                                      initial={{ opacity: 0, y: 20 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ delay: 0.6, duration: 0.8 }}
                                      className="absolute bottom-8 left-8 right-8"
                                    >
                                      <div className="flex items-center gap-3 mb-3">
                                        <span className="text-white text-xs font-extrabold uppercase tracking-[0.3em]">
                                          {solution.subtitle}
                                        </span>
                                      </div>
                                      <h4 className="text-2xl md:text-3xl font-bold text-white tracking-tighter">
                                        {solution.title}
                                      </h4>
                                    </motion.div>
                                  </div>
                                </motion.div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          <CTA />
          <Footer />
        </div>
      </PageTransition>
    </SmoothScroll>
  );
}