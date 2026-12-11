import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Pricing() {
  return (
    <section className="bg-white p-8 lg:p-12 border-b border-brand-border">
      <div className="w-full flex justify-between items-end mb-12">
        <h2 className="font-outfit font-bold text-[32px] md:text-[48px] text-brand-ink leading-tight m-0">
          Paket Unggulan.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        
        {/* Card 1: Starter */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="border border-brand-ink p-8 flex flex-col h-full transform hover:-translate-y-1 transition-all duration-200"
        >
          <h3 className="font-outfit font-semibold text-[24px] text-brand-ink mb-6">Starter</h3>
          
          <div className="flex items-baseline mb-2">
                    <span className="font-poppins font-bold text-[60px] md:text-[80px] text-brand-ink leading-none">20</span>
            <span className="font-outfit text-xl font-semibold ml-2 text-brand-ink">Mbps</span>
          </div>
          <div className="font-outfit text-lg font-medium text-brand-orange mb-8">Rp 150.000/bln</div>

          <ul className="flex flex-col gap-3 mb-10 flex-grow font-outfit text-sm">
            {['Unlimited Data', '1 Static IP Address', 'Support 24/7'].map((feature, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-brand-orange font-bold">✓</span>
                <span className="opacity-80">{feature}</span>
              </li>
            ))}
          </ul>

          <a href="https://wa.me/628979844316?text=Halo%20GCN,%20saya%20tertarik%20dengan%20Paket%20Starter." target="_blank" rel="noopener noreferrer" className="w-full bg-transparent border-2 border-brand-ink text-brand-ink font-outfit font-bold uppercase tracking-widest py-4 hover:bg-brand-ink hover:text-white transition-colors block text-center">
            Pilih Starter
          </a>
        </motion.div>

        {/* Card 2: Pro (Featured) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="border border-brand-ink bg-brand-ink text-white p-8 flex flex-col h-full relative transform hover:-translate-y-1 transition-all duration-200"
        >
          <span className="absolute -top-3 right-6 bg-brand-yellow text-brand-ink px-3 py-1 font-outfit font-bold text-[10px] tracking-widest uppercase">
            Terpopuler
          </span>
          
          <h3 className="font-outfit font-semibold text-[24px] text-white mb-6">Pro</h3>
          
          <div className="flex items-baseline mb-2">
            <span className="font-poppins font-bold text-[60px] md:text-[80px] text-white leading-none">50</span>
            <span className="font-outfit text-xl font-semibold ml-2 text-white">Mbps</span>
          </div>
          <div className="font-outfit text-lg font-medium text-brand-yellow mb-8">Rp 250.000/bln</div>

          <ul className="flex flex-col gap-3 mb-10 flex-grow font-outfit text-sm">
            {['Unlimited Data', '2 Static IP Address', 'Gratis Instalasi', 'Priority Support 24/7'].map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-white/80">
                <span className="text-brand-lime font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <a href="https://wa.me/628979844316?text=Halo%20GCN,%20saya%20tertarik%20dengan%20Paket%20Pro." target="_blank" rel="noopener noreferrer" className="w-full bg-brand-orange hover:bg-[#E55300] text-white font-outfit font-bold uppercase tracking-widest py-4 transition-transform hover:-translate-y-0.5 rounded-[4px] block text-center">
            Pilih Paket Pro
          </a>
        </motion.div>

        {/* Card 3: Ultra */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border border-brand-ink p-8 flex flex-col h-full transform hover:-translate-y-1 transition-all duration-200"
        >
          <h3 className="font-outfit font-semibold text-[24px] text-brand-ink mb-6">Ultra</h3>
          
          <div className="flex items-baseline mb-2">
            <span className="font-poppins font-bold text-[60px] md:text-[80px] text-brand-ink leading-none">100</span>
            <span className="font-outfit text-xl font-semibold ml-2 text-brand-ink">Mbps</span>
          </div>
          <div className="font-outfit text-lg font-medium text-brand-orange mb-8">Rp 399.000/bln</div>

          <ul className="flex flex-col gap-3 mb-10 flex-grow font-outfit text-sm">
            {['Unlimited Data', '1 Static IP Address', 'Gratis Router Premium', 'Dedicated Support 24/7'].map((feature, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-brand-orange font-bold">✓</span>
                <span className="opacity-80">{feature}</span>
              </li>
            ))}
          </ul>

          <a href="https://wa.me/628979844316?text=Halo%20GCN,%20saya%20tertarik%20dengan%20Paket%20Ultra." target="_blank" rel="noopener noreferrer" className="w-full bg-transparent border-2 border-brand-ink text-brand-ink font-outfit font-bold uppercase tracking-widest py-4 hover:bg-brand-ink hover:text-white transition-colors block text-center">
            Pilih Ultra
          </a>
        </motion.div>

      </div>
    </section>
  );
}
