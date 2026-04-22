'use client';

import React from 'react';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar/NavBar';
import Footer from '@/components/Footer/Footer';
import CTA from '@/components/CTA/CTA';
import PageHero from '@/components/PageHero';
import ScrollProgress from '@/components/Services/ScrollProgress/ScrollProgress';
import SmoothScroll from '@/components/SmoothScroll';
import PageTransition from '@/components/PageTransition';
import Image from 'next/image';

const coreServices = [
    {
    id: "01",
    title: "Risk Management & Audits",
    subtitle: "Systematic Identification",
    description:
      "We follow a structured, data-led approach to identify, evaluate, and prioritize risks across industrial operations. Through forensic audits and detailed exposure mapping, we uncover hidden vulnerabilities early and define clear strategies to minimize potential losses.",
    features: [
      "Forensic Risk Audits",
      "Exposure Evaluation",
      "Loss Treatment Strategy",
    ],
    stat: { value: "360°", label: "Exposure Mapping" },
    image: "/images/RiskManagement.jpg.jpeg",
  },
  {
    id: "02",
    title: "Policy Placement & Optimization",
    subtitle: "Precision Placement",
    description:
      "Our placement process is driven by technical analysis and strong market relationships built over two decades. We conduct competitive evaluations across 21+ insurers, ensuring every policy is aligned, optimized, and free from coverage gaps through detailed wording analysis and gap identification.",
    features: [
      "Risk Profiling",
      "Policy Wording Analysis & Gap Identification",
      "Competitive Bidding (21+ Insurers)",
      "Portfolio Rationalization",
    ],
    stat: { value: "21+", label: "Insurers" },
    image: "/images/Policy.jpeg",
  },
  {
    id: "03",
    title: "Claims & Policy Lifecycle Management",
    subtitle: "Post-Placement Vigilance",
    description:
      "Our role continues well beyond policy placement. We actively manage claims, endorsements, and renewals to ensure your coverage remains aligned with evolving operational risks and business scale.",
    features: [
      "Claims Assistance",
      "Endorsement Management",
      "Renewal Tracking",
    ],
    stat: { value: "100%", label: "Lifecycle Oversight" },
    image: "/images/service-claims.jpeg",
  },
  {
    id: "04",
    title: "Loss Prevention & Risk Improvement",
    subtitle: "Proactive Defense",
    description:
      "We help shift your risk approach from reactive to proactive. Through structured loss prevention protocols and risk scoring systems, we reduce claim frequency, improve insurability, and optimize premium outcomes.",
    features: [
      "Loss Prevention Audits",
      "Risk Scoring",
      "Premium Optimization",
    ],
    stat: { value: "40%", label: "Claim Reduction" },
    image: "/images/service-risk-engineering.png",
  },
  {
    id: "05",
    title: "Specialized Risk Services",
    subtitle: "Beyond Standard Coverage",
    description:
      "Our specialized assessments address operational and compliance risks that standard policies often overlook. These services are designed for industrial environments where safety, efficiency, and claim readiness are critical.",
    features: [
      "Energy Audits",
      "Safety Reviews",
      "Process Audits",
      "Claim Consultancy",
    ],
    stat: { value: "5x", label: "Audit Depth" },
    image: "/images/serice-risk.jpeg",
  },
   {
    id: "06",
    title: "Industry Domain Expertise",
    subtitle: "Sector-Deep Knowledge",
    description:
      "With experience across heavy industries, infrastructure, energy, healthcare, and hospitality, we understand the operational nuances that define sector-specific risks. This enables precise risk mapping and tailored coverage structuring.",
    features: [
      "Domain Risk Mapping",
      "Sector Specialization",
      "Multi-Line Coverage Structuring",
    ],
    stat: { value: "15+", label: "Industries" },
    image: "/images/service-business.png",
  },
   {
    id: "07",
    title: "From Policy To Claims",
    subtitle: "End-to-End Framework",
    description:
      "We offer comprehensive insurance solutions spanning engineering, property, marine, liability, and employee benefits. Each solution is designed to deliver seamless protection across the full industrial risk lifecycle.",
    features: [
      "Engineering & Trade Covers",
      "Property & Casualty",
      "Marine & Transit",
      "Employee Benefits",
    ],
    stat: { value: "₹500Cr+", label: "Coverage Scope" },
    image: "/images/service-claims-advocacy.png",
  },
  {
    id: "08",
    title: "Insurance Broker Services",
    subtitle: "IRDAI-Regulated Advisory",
    description:
      "As an IRDAI-licensed broker, we combine regulatory strength with practical advisory. Our approach ensures every solution is tailored, compliant, and aligned with the best interests of your organization.",
    features: [
      "IRDAI Licensed",
      "Risk Consultancy",
      "Tailored Insurance Structuring",
    ],
    stat: { value: "20+", label: "Years Experience" },
    image: "/images/service-strategic-placement.png",
  },
];

const Card = React.memo(({ card, index }: any) => {
    const isEven = index % 2 === 0;
    const isFirst = index === 0;

    return (
        <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10 lg:gap-20 w-full max-w-7xl mx-auto py-12 lg:py-20 border-b border-gray-200 last:border-0`}>
            {/* Image section */}
            <div className="w-full lg:w-1/2 rounded-[2rem] overflow-hidden aspect-video lg:aspect-[4/3] bg-gray-100 shadow-sm relative">
                <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={isFirst}
                    loading={isFirst ? undefined : "lazy"}
                    className={`object-cover ${
                        card.title === "Risk Management & Audits"
                        ? "object-[80%_center] max-[720px]:object-[101%_center]"
                        : card.title === "Claims & Policy Lifecycle Management"
                        ? "object-[80%_center]"
                        : "object-center"
                    }`}
                />
            </div>

            {/* Text section */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
                <div className="mb-4">
                    <span className="text-accent text-sm font-bold uppercase tracking-[0.2em]">{card.subtitle}</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight tracking-tight">
                    {card.title}
                </h2>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed font-medium mb-10 max-w-xl">
                    {card.description}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-4">
                    {card.features.map((feature: string, i: number) => (
                        <div key={i} className="flex items-center gap-2.5">
                            <div className="w-2 h-2 rounded-full bg-accent" />
                            <span className="text-sm font-semibold text-primary">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
})

Card.displayName = 'Card';

export default function ServicesPage() {
    return (
        <SmoothScroll>
            <NavBar />
            <PageTransition>
                <div className="bg-white min-h-screen text-primary">
                    <ScrollProgress />

                    <PageHero
                        title="Expertise"
                        subtitle="De-risking the future for India's industrial giants through precision engineering and strategic transfer."
                        breadcrumb="Services"
                        backgroundImage="/images/service-top2.jpeg"
                    />

                    {/* Services Cards Section */}
                    <div className="relative pb-8 bg-gray-50/50">
                        <div className="container mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-12 text-center flex flex-col items-center">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="flex items-center gap-4 mb-6"
                            >
                                <span className="text-sm font-extrabold tracking-[0.3em] text-accent uppercase">Our Services</span>
                            </motion.div>
                            <div className="overflow-hidden mb-0">
                                <motion.h2
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="text-4xl sm:text-5xl md:text-[64px] font-heading font-extrabold text-primary tracking-tight leading-[1.15]"
                                >
                                    The Protection<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-accent font-bold">Matrix.</span>
                                </motion.h2>
                            </div>
                        </div>
                        <div className="container mx-auto px-6 md:px-12 flex flex-col w-full mb-12">
                            {coreServices.map((service, i) => (
                                <Card key={service.id} index={i} card={service} />
                            ))}
                        </div>
                    </div>

                    {/* How We Work */}
                    <section className="py-12 md:py-16 bg-white relative overflow-hidden">
                        <div className="container mx-auto px-6 md:px-12 relative z-10">

                            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 gap-8">
                                <div className="max-w-2xl">
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-4 mb-6"
                                    >
                                        <span className="text-sm font-extrabold tracking-[0.3em] text-accent uppercase">How We Work</span>
                                    </motion.div>
                                    <div className="overflow-hidden">
                                        <motion.h2
                                            initial={{ y: "100%" }}
                                            whileInView={{ y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                            className="text-4xl sm:text-5xl md:text-[64px] font-heading font-extrabold text-primary tracking-tight leading-[1.15]"
                                        >
                                            From Discovery<br />
                                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-accent">to Defense</span>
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
                                    A disciplined four-phase engagement protocol built on two decades of institutional risk management experience.
                                </motion.p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 rounded-2xl md:rounded-[2rem] overflow-hidden border border-gray-200">
                                {[
                                    { title: "Discovery", desc: "Deep-dive workshops with your leadership to map every exposure vector, contractual obligation, and operational dependency across your enterprise." },
                                    { title: "Architecture", desc: "Quantitative stress-testing of your current risk portfolio against catastrophic scenarios, followed by custom framework design with 21+ insurers." },
                                    { title: "Placement", desc: "Competitive bidding across the entire Indian insurance market to secure preferential terms, followed by meticulous policy documentation and review." },
                                    { title: "Stewardship", desc: "Continuous portfolio monitoring, proactive renewal management, and dedicated claims advocacy ensuring your coverage never falls behind your growth." },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                        className="bg-white p-8 md:p-10 group hover:bg-gray-50/50 transition-colors duration-500 relative overflow-hidden"
                                    >
                                        <motion.div
                                            initial={{ height: 0 }}
                                            whileHover={{ height: '100%' }}
                                            transition={{ duration: 0.7 }}
                                            className="absolute top-0 left-0 w-1 bg-accent"
                                        />
                                        <h3 className="text-3xl font-bold text-primary mb-4 tracking-tight">{item.title}</h3>
                                        <p className="text-gray-500 leading-relaxed font-medium text-sm">{item.desc}</p>
                                        <motion.div
                                            initial={{ width: '40px' }}
                                            whileHover={{ width: '100%' }}
                                            transition={{ duration: 0.5 }}
                                            className="h-[2px] bg-accent mt-8"
                                        />
                                    </motion.div>
                                ))}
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