import React from 'react';
import { motion } from 'framer-motion';
import { StarIcon } from '../../utils/icons';

const testimonials = [
  {
    name: "Major Solar EPC Contractor",
    role: "Prompt Team Response & Technical Depth",
    quote: "In the fast-evolving solar EPC space, technical delays can be incredibly costly. Their team’s response time is exceptional; they provide deep technical insights that go far beyond standard service. It’s refreshing to work with a partner that understands the nuances of solar infrastructure and treats every query with the urgency our projects demand."
  },
  {
    name: "Major Road Contractor",
    role: "Focus Strengths: Claims Support & Operational Empathy",
    quote: "Road construction involves high-stakes risks and unpredictable environments. When we faced a significant asset claim, the team’s empathetic approach made all the difference. They recognized the pressure on our timelines and handled the entire claims process with a proactive mindset, allowing us to stay focused on the project while they secured our interests."
  },
  {
    name: "Major Transmission Line Contractor",
    role: "Focus Strength: Clarity with Policy Wordings & Exclusions",
    quote: "Transparency is everything when you are dealing with transmission line projects across difficult terrains. This team excels at providing absolute clarity on policy wordings. They walked us through every clause, ensuring we understood the inclusions and exclusions without any 'fine print' surprises. This level of transparency is vital for our risk management strategy."
  },
  {
    name: "Hydro Power Contractor",
    role: "Focus Strength: Timely Updates & Communication Consistency",
    quote: "Hydro projects are long-term commitments with many moving parts. What stands out most is their consistency. We never have to chase them for information; their timely updates keep our project leads informed at every stage. This streamlined communication is exactly what a major contractor needs to maintain smooth operations over several years."
  },
  {
    name: "Industrial Contractor",
    role: "Focus Strength: Formidable Claims Advocacy",
    quote: "During a complex industrial equipment failure, their claims support was truly top-tier. They don't just act as a middleman; they act as a true advocate. They translated our technical losses into a robust claim submission that reflected the true intent of our policy. Their persistence and expertise resulted in a resolution that exceeded our expectations."
  }
];

interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, quote }) => (
  <div
    className="w-[85vw] md:w-[500px] flex-shrink-0 bg-white p-6 md:p-8 mx-4 border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300"
  >
    <div className="flex items-center gap-4 mb-6">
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