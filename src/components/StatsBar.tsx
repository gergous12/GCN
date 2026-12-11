import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export default function StatsBar() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: '99.9', suffix: '%', label: 'Uptime' },
    { number: '50.000', suffix: '+', label: 'Pelanggan' },
    { number: '15', suffix: '+', label: 'Kota' },
    { number: '24', suffix: '/7', label: 'Support' }
  ];

  return (
    <section className="bg-brand-off-white border-b border-brand-border" ref={containerRef}>
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10 md:py-16 grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-brand-border/60">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10px" }}
            transition={{ duration: 0.5, delay: i * 0.08, type: "spring" }}
            className="flex flex-col items-center justify-center text-center py-6 md:py-0 md:px-4"
          >
            <div className="font-poppins font-extrabold text-[32px] sm:text-[38px] md:text-[44px] lg:text-[48px] text-brand-orange leading-none tracking-tight">
              {isVisible ? stat.number : '0'}{stat.suffix}
            </div>
            <div className="font-outfit text-[11px] sm:text-[12px] uppercase tracking-[0.18em] lg:tracking-widest text-brand-ink-muted font-bold mt-2.5">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
