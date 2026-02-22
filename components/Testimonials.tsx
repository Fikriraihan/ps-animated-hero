'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Finally, gear that respects the surf culture but looks sharp enough for a client meeting.",
    author: "Alex R.",
    role: "Creative Director & Surfer"
  },
  {
    quote: "The fabric feels incredible. It moves with you, never against you.",
    author: "Sarah K.",
    role: "Visual Artist"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#080808] border-y border-white/5 relative z-20">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sm font-semibold tracking-widest text-[#4A90E2] uppercase mb-16"
        >
            Community Voices
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {testimonials.map((item, i) => (
            <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center"
            >
              <p className="text-xl md:text-2xl text-white/80 font-light italic mb-6 leading-relaxed">
                "{item.quote}"
              </p>
              <div className="text-sm">
                <span className="font-bold text-white block mb-1">{item.author}</span>
                <span className="text-white/40">{item.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
