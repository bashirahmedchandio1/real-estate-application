"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { number: 500, suffix: '+', label: 'Properties Sold' },
  { number: 8, suffix: 'B+', label: 'AED Transaction Volume' },
  { number: 15, suffix: '+', label: 'Years of Excellence' },
  { number: 98, suffix: '%', label: 'Client Satisfaction' },
  { number: 50, suffix: '+', label: 'International Awards' },
  { number: 24, suffix: '/7', label: 'Concierge Service' }
];

function Counter({ number, suffix, label }: { number: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const timer = setInterval(() => {
        setCount(prev => {
          if (prev < number) {
            return Math.min(prev + Math.ceil(number / 50), number);
          }
          return number;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [isInView, number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center p-6 bg-white rounded-lg shadow-lg border border-blue-500/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
        <span className="bg-linear-to-r from-slate-600 to-blue-500 bg-clip-text text-transparent">
          {count}{suffix}
        </span>
      </div>
      <p className="text-gray-600 font-medium">{label}</p>
    </motion.div>
  );
}

export default function WhyChooseWonre() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Wonre
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Numbers that speak to our commitment to excellence and client satisfaction
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Counter
              key={index}
              number={stat.number}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}