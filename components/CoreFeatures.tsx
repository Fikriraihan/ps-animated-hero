'use client';

import { motion } from 'framer-motion';

const features = [
  {
    title: "Eco-Conscious Materials",
    description: "Recycled nylons and organic cottons that minimize environmental impact without sacrificing durability."
  },
  {
    title: "Adaptive Design",
    description: "Cuts and fits engineered for dynamic movement, bridging the gap between active performance and street fashion."
  },
  {
    title: "Timeless Aesthetic",
    description: "Minimalist branding and essential colorways that transcend seasonal trends."
  }
];

export default function CoreFeatures() {
  return (
    <section className="py-24 md:py-32 bg-[#050505] relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="border-t border-white/10 pt-8"
            >
              <h3 className="text-2xl font-bold text-white/90 mb-4">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed max-w-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
