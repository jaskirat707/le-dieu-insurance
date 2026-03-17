import React from 'react';
import { motion } from 'framer-motion';
import { StarIcon } from '../../utils/icons';

const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Director of Operations, Zenith Logistics | Mumbai",
    quote: "The prompt team response from Le Dieu has been a game changer for us. Whenever we need a clarification or an urgent certificate, their team revolves around speed and efficiency. It's refreshing to work with a broker that truly values our time.",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Neha Sharma",
    role: "CFO, Apex Manufacturing | New Delhi",
    quote: "Insurance can be complex, but Le Dieu provided unmatched clarity with policy wordings and exclusions. They took the time to explain every detail carefully, ensuring we knew exactly what was covered without any hidden surprises.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Vikram Desai",
    role: "Managing Director, BuildTech Infra | Pune",
    quote: "When an unexpected incident struck our site, Le Dieu displayed exceptional claims support. They aggressively fought for our settlement and navigated all surveyor requirements on our behalf. Their dedication during a crisis is unmatched.",
    img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Priya Menon",
    role: "Head of HR, Synapse Solutions | Bengaluru",
    quote: "Managing employee benefit portfolios is tough, but Le Dieu makes it entirely stress-free. We always receive timely updates regarding renewals, claim statuses, and market trends. Their proactive communication is flawless.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Rajiv Khurana",
    role: "CEO, Stellar Retail Group | Chandigarh",
    quote: "What impressed me most about Le Dieu is their highly empathetic approach. They don't just sell policies; they genuinely care about protecting our business. They listened strictly to our fears and designed a safety net tailored for us.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  }
];

interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
  img: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, quote, img }) => (
  <div
    className="w-[85vw] md:w-[500px] flex-shrink-0 bg-white p-6 md:p-8 mx-4 border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300"
  >
    <div className="flex items-center gap-4 mb-6">
      <img src={img} alt={name} className="w-14 h-14 rounded-full object-cover" />
      <div>
        <h4 className="text-xl font-bold text-gray-900 leading-tight">{name}</h4>
        <p className="text-sm text-gray-500 font-medium">{role}</p>
      </div>
    </div>

    <p className="text-gray-700 leading-relaxed font-normal text-[17px]">
      {quote.split(/(Le Dieu)/g).map((part, i) => 
        part === 'Le Dieu' ? <strong key={i} className="font-bold text-primary">{part}</strong> : part
      )}
    </p>
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-16 md:py-32 bg-white overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12 mb-6 md:mb-10">
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as any }}
            className="flex items-center gap-4 mb-4 md:mb-8"
          >

            <span className="text-sm font-extrabold tracking-[0.3em] text-accent uppercase">Voices of Trust</span>
          </motion.div>

          <div className="overflow-hidden py-2">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as any }}
              className="text-4xl sm:text-5xl md:text-[64px] font-heading font-extrabold text-primary tracking-tight leading-[1.15]"
            >
              <span className="text-primary tracking-tighter">Client</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-accent">Perspectives</span>
            </motion.h2>
          </div>
        </div>
      </div>

      <div className="relative w-full">
        {/* Soft Gradient Masks for Premium Feel */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

        <div className="flex overflow-hidden py-10">
          <motion.div
            className="flex gap-8 md:gap-12"
            animate={{ x: "-50%" }}
            transition={{
              duration: 80,
              ease: "linear",
              repeat: Infinity
            }}
            style={{ width: "max-content" }}
          >
            {[...testimonials, ...testimonials, ...testimonials].map((item, index) => (
              <TestimonialCard
                key={index}
                {...item}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;