import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative bg-white flex flex-col border-b border-brand-border min-h-[600px] overflow-hidden">
      {/* Background Image right-aligned with Parallax */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Softening the gradient so the image is much more visible, especially on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10 w-full lg:w-[60%] h-full"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-transparent z-10 w-full h-full lg:hidden"></div>
        <motion.img 
          src="/hero-bg.jpg" 
          alt="Gedung Perusahaan GCN" 
          style={{ y: yImage }}
          className="w-full h-[120%] object-cover object-center lg:object-[80%_center] absolute -top-[10%]"
        />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row w-full flex-grow mx-auto">
        
        {/* Left Column */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          style={{ y: yText, opacity: opacityText }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:w-[62%] p-8 lg:p-12 xl:p-20 flex flex-col justify-center w-full min-h-[550px]"
        >
          <div>
            <span className="inline-block font-outfit text-[12px] font-bold uppercase tracking-[0.25em] text-white bg-brand-orange px-3 py-1 mb-6">
              Internet Fiber Optic Lampung
            </span>
            <h1 className="font-bebas text-[72px] sm:text-[90px] xl:text-[110px] leading-[0.88] text-brand-ink m-0">
              KONEKSI<br/>
              TANPA<br/>
              <span className="relative inline-block">BATAS<span className="absolute bottom-2 left-0 w-full h-[6px] bg-brand-orange -z-10"></span></span>.
            </h1>
            <p className="mt-8 text-[18px] text-brand-ink-muted max-w-[460px] leading-relaxed font-jakarta">
              Fiber optic berkecepatan tinggi, hadir untuk rumah & bisnis di seluruh Provinsi Lampung. Stabil, cepat, dan terpercaya.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link to="/#paket" className="bg-brand-orange hover:bg-[#E55300] text-white font-outfit font-bold px-8 py-4 rounded-[4px] text-base uppercase tracking-tight transition-transform hover:-translate-y-0.5 inline-block text-center shadow-lg shadow-brand-orange/20">
                Lihat Paket
              </Link>
              <Link to="/#jangkauan" className="border-2 border-brand-ink text-brand-ink font-outfit font-bold px-8 py-4 rounded-[4px] hover:bg-brand-ink hover:text-white transition-colors text-base uppercase tracking-tight inline-block text-center bg-white/50 backdrop-blur-sm">
                Cek Jangkauan
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right Column / Floating Elements */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          style={{ y: yText, opacity: opacityText }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="lg:w-[38%] relative flex flex-col justify-end w-full p-8 lg:p-12 min-h-[100px] lg:min-h-[550px]"
        >
          <div className="flex flex-wrap gap-3 mt-6 justify-end items-end h-full relative z-20">
             <div className="bg-white/90 backdrop-blur-md px-4 py-2 border border-brand-border shadow-xl text-[11px] text-brand-ink font-bold uppercase font-outfit">Bandwidth Simetris 1:1</div>
             <div className="bg-brand-orange px-4 py-2 text-[11px] text-white shadow-xl font-bold uppercase font-outfit">100% Fiber Optic</div>
          </div>
        </motion.div>

      </div>

      {/* Marquee Ticker */}
      <div className="h-[44px] bg-brand-ink border-t border-brand-ink flex items-center overflow-hidden z-20">
        <div className="flex gap-12 font-bebas text-lg text-brand-lime items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          <span>BANDAR LAMPUNG &bull;</span>
          <span>METRO &bull;</span>
          <span>PRINGSEWU &bull;</span>
          <span>LAMPUNG SELATAN &bull;</span>
          <span>LAMPUNG TENGAH &bull;</span>
          <span>LAMPUNG TIMUR &bull;</span>
          <span>PESAWARAN &bull;</span>
          <span>TULANG BAWANG &bull;</span>
          <span>BANDAR LAMPUNG &bull;</span>
          <span>METRO &bull;</span>
          <span>PRINGSEWU &bull;</span>
          <span>LAMPUNG SELATAN &bull;</span>
          <span>LAMPUNG TENGAH &bull;</span>
          <span>LAMPUNG TIMUR &bull;</span>
          <span>PESAWARAN &bull;</span>
          <span>TULANG BAWANG &bull;</span>
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
