import React, { useState, useEffect } from 'react';
import { ArrowIcon } from '../../utils/icons';
import { motion, AnimatePresence } from 'framer-motion';
import Link from "next/link";
import Image from 'next/image';

const heroImages = [
  "/images/high-voltage-power-line-across-dnieper-river-khortytsia-island-zaporizhia-ukraine.jpg",
  "/images/WhatsApp Image 2026-02-17 at 18.04.11 (1).jpeg",
  "/images/WhatsApp Image 2026-02-17 at 18.04.11.jpeg"
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const textRevealVariants = {
    hidden: { y: "100%" },
    visible: {
      y: 0,
      transition: { duration: 1.2, ease: EASE }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
        ease: EASE
      }
    }
  };

  return (
    <section className="relative h-[80vh] min-h-[600px] md:h-screen md:min-h-[700px] w-full overflow-hidden font-sans bg-primary">

      {/* Preload all hero images (hidden) */}
      <div className="hidden">
        {heroImages.slice(1).map((src, i) => (
          <div key={i} className="relative w-full h-full">
            <Image src={src} alt="" fill priority sizes="100vw" />
          </div>
        ))}
      </div>

      {/* Background Slider — single image layer with crossfade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.8, ease: EASE },
              scale: { duration: 10, ease: "linear" }
            }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={heroImages[currentImage]}
              alt="Background"
              fill
              sizes="100vw"
              priority={currentImage === 0}
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent z-10" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 h-full flex items-center">
        <div className="w-full pt-32 md:pt-20 pb-16 md:pb-0">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-3xl"
          >

            {/* Masked Text Reveal Animation */}
            <div className="mb-3 md:mb-5">
              <div className="overflow-hidden">
                <motion.h1
                  variants={textRevealVariants}
                  className="text-white tracking-tight drop-shadow-lg block font-heading font-extrabold leading-[1.1] md:leading-[1.1]"
                  style={{ fontSize: 'clamp(2.5rem, 8vw, 4.2rem)' }}
                >
                  Helping Protect
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1
                  variants={textRevealVariants}
                  className="font-heading font-extrabold text-white block leading-[1.1] md:leading-[1.1]"
                  style={{ fontSize: 'clamp(2.5rem, 8vw, 4.2rem)' }}
                >
                  What Matters Most.
                </motion.h1>
              </div>
            </div>

            <div className="overflow-hidden mb-5 md:mb-8">
              <motion.p
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } } }}
                className="text-white/80 text-lg md:text-xl leading-relaxed max-w-xl font-medium"
              >
                Your Trusted Partner for finding the right insurance solutions.
              </motion.p>
            </div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.7 } } }}
              className="flex flex-wrap items-center gap-4 md:gap-6"
            >
              <Link href="/about" className="h-14 px-8 bg-accent text-white rounded-full font-semibold text-lg hover:bg-accent-hover active:scale-95 transition-all flex items-center gap-2 hover:scale-105 transform duration-300">
                Learn More <ArrowIcon className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>

    </section>
  );
};

export default Hero;