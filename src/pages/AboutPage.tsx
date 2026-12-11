import { Target, Lightbulb, Users, Globe, Building2, History } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function AboutPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="bg-brand-off-white border-b border-brand-border py-20 px-6 lg:px-12 overflow-hidden relative">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10"
        >
          <div className="lg:w-1/2">
            <span className="font-outfit text-[12px] font-bold uppercase tracking-[0.25em] text-brand-orange block mb-4">
              — Profil Perusahaan
            </span>
            <h1 className="font-bebas text-[64px] md:text-[96px] leading-[0.9] text-brand-ink m-0 mb-6">
              MENGHUBUNGKAN<br/>
              NUSANTARA.
            </h1>
            <p className="font-jakarta text-[16px] md:text-[18px] text-brand-ink-muted leading-relaxed max-w-lg mb-8">
              Gurita Cyber Nusantara (GCN) didirikan dengan satu tujuan: memberikan akses internet fiber optic yang cepat, stabil, dan tanpa batas bagi seluruh pelosok Indonesia. Kami percaya konektivitas adalah hak dasar untuk kemajuan bangsa.
            </p>
          </div>
          <div className="lg:w-1/2 relative">
            {/* Minimalist image container */}
            <div className="border-4 border-brand-ink p-2 bg-white transform rotate-2">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Gedung Pusat Gurita Cyber Nusantara" 
                className="w-full h-auto aspect-[4/3] object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-brand-yellow text-brand-ink font-outfit font-bold px-6 py-3 border-2 border-brand-ink transform -rotate-3 text-lg uppercase tracking-widest"
            >
              Kantor Pusat GCN
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Visi Misi Section */}
      <section className="py-24 px-6 lg:px-12 border-b border-brand-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-brand-ink text-white p-10 lg:p-16 border border-brand-ink transform hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-brand-lime p-3 rounded-full text-brand-ink">
                <Target size={32} />
              </div>
              <h2 className="font-bebas text-[48px] m-0 leading-none">VISI</h2>
            </div>
            <p className="font-jakarta text-[18px] leading-relaxed text-white/90">
              Menjadi penyedia layanan internet fiber optic terbesar dan terpercaya di Indonesia, yang meruntuhkan kesenjangan digital dan memberdayakan masyarakat menuju masa depan inovatif.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-brand-orange text-white p-10 lg:p-16 border-2 border-brand-ink transform hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-white p-3 rounded-full text-brand-orange">
                <Lightbulb size={32} />
              </div>
              <h2 className="font-bebas text-[48px] m-0 leading-none">MISI</h2>
            </div>
            <ul className="font-jakarta text-[18px] leading-relaxed text-white/90 space-y-4">
              <li className="flex items-start gap-3">
                <span className="font-poppins font-bold">1.</span>
                Menyediakan infrastruktur digital kelas dunia dengan harga yang terjangkau.
              </li>
              <li className="flex items-start gap-3">
                <span className="font-poppins font-bold">2.</span>
                Memberikan pelayanan teknis tercepat dan paling solutif dengan pendekatan lokal.
              </li>
              <li className="flex items-start gap-3">
                <span className="font-poppins font-bold">3.</span>
                Mendorong literasi dan adopsi digitalisasi pada UMKM serta sektor pendidikan.
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Core Values / Nilai Perusahaan */}
      <section className="bg-brand-off-white py-24 px-6 lg:px-12 border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-[32px] md:text-[48px] text-brand-ink leading-tight m-0 mb-4">
              Nilai Inti Kami.
            </h2>
            <p className="font-jakarta text-[16px] text-brand-ink-muted">
              Pondasi yang membentuk setiap keputusan dan layanan yang kami berikan.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 border border-brand-ink flex flex-col items-center text-center group"
            >
              <Globe size={48} className="text-brand-orange mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-outfit font-bold text-[24px] text-brand-ink mb-4">Inklusivitas</h3>
              <p className="font-jakarta text-[15px] text-brand-ink-muted">
                Internet bukan barang mewah. Kami berkomitmen untuk menjangkau daerah yang selama ini belum tersentuh fiber optic.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white p-8 border border-brand-ink flex flex-col items-center text-center group"
            >
              <Users size={48} className="text-brand-lime mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-outfit font-bold text-[24px] text-brand-ink mb-4">Pelanggan Prioritas</h3>
              <p className="font-jakarta text-[15px] text-brand-ink-muted">
                Tidak ada robot yang membalas keluhan Anda. Kami menyiapkan tim teknisi lokal yang humanis, responsif, dan ahli.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white p-8 border border-brand-ink flex flex-col items-center text-center group"
            >
              <Building2 size={48} className="text-brand-yellow mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-outfit font-bold text-[24px] text-brand-ink mb-4">Transparansi</h3>
              <p className="font-jakarta text-[15px] text-brand-ink-muted">
                Harga jujur tanpa biaya tersembunyi. Kecepatan riil tanpa FUP jebakan. Kami menghargai kepercayaan Anda di atas segalanya.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sejarah / Milestone */}
      <section className="py-24 px-6 lg:px-12 bg-white border-b border-brand-border">
        <div className="max-w-4xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 mb-16 border-b-2 border-brand-ink pb-4"
          >
            <History size={36} className="text-brand-orange" />
            <h2 className="font-outfit font-bold text-[32px] md:text-[40px] text-brand-ink m-0">
              Perjalanan GCN
            </h2>
          </motion.div>

          <div className="space-y-12">
            {[
              { year: "2018", title: "Awal Mula yang Sederhana", color: "bg-brand-orange", desc: "GCN didirikan di Bandar Lampung dengan tim kecil berjumlah 5 orang, melayani RT/RW net dengan infrastruktur wireless yang sederhana sebelum beralih ke kabel." },
              { year: "2021", title: "Ekspansi Jaringan Fiber", color: "bg-brand-lime", desc: "Investasi besar dilakukan untuk membangun backbone fiber optic di wilayah luar ibukota, mencakup berbagai kota di Sumatra Selatan dan Jawa Barat." },
              { year: "2025 (Sekarang)", title: "Tumbuh Bersama Komunitas", color: "bg-brand-yellow", desc: "Kini melayani lebih dari 50.000 pelanggan aktif dan 2.000+ pelaku UMKM. GCN diakui sebagai salah satu provider internet regional paling menjanjikan di Indonesia." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="relative pl-8 md:pl-12 border-l-2 border-brand-border"
              >
                <div className={`absolute -left-[11px] top-1 w-5 h-5 ${item.color} rounded-full border-4 border-white`}></div>
                <div className={`font-poppins font-bold text-[24px] ${item.color.replace('bg-', 'text-')} mb-2`}>{item.year}</div>
                <h4 className="font-outfit font-bold text-[20px] text-brand-ink mb-2">{item.title}</h4>
                <p className="font-jakarta text-[15px] text-brand-ink-muted">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Alamat & Lokasi */}
      <section className="bg-brand-off-white py-24 px-6 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          {/* Info Text */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 flex flex-col justify-center"
          >
            <h2 className="font-bebas text-[48px] md:text-[64px] leading-[0.9] text-brand-ink m-0 mb-6">
              KUNJUNGI<br/>KANTOR PUSAT KAMI.
            </h2>
            <div className="bg-brand-ink text-white p-8 border-l-4 border-brand-orange">
              <h4 className="font-outfit font-bold text-[20px] mb-2">Gurita Cyber Nusantara (GCN)</h4>
              <p className="font-jakarta text-[15px] text-white/80 leading-relaxed mb-6">
                Perum Puri Tirtayasa Indah, Jalan Bangka Blok A No.5,<br/>
                Kel. Sukabumi Indah, Kec. Sukabumi,<br/>
                Kota Bandar Lampung, Lampung, 35134
              </p>
              <div className="flex gap-4">
                <a href="https://wa.me/628979844316?text=Halo%20GCN,%20saya%20ingin%20berkunjung%20ke%20kantor%20pusat." target="_blank" rel="noopener noreferrer" className="bg-brand-orange hover:bg-[#E55300] text-white font-outfit font-bold px-6 py-3 rounded-[4px] text-sm uppercase tracking-wider transition-colors inline-block text-center w-full">
                  Hubungi di WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-2/3 w-full h-[400px] lg:h-[500px] border-4 border-brand-ink p-2 bg-white relative group"
          >
            <div className="absolute inset-0 z-10 pointer-events-none ring-1 ring-inset ring-brand-ink/10"></div>
            <iframe 
               src="https://maps.google.com/maps?q=Perum+Puri+Tirtayasa+Indah,+Jalan+Bangka+Blok+A+No.5,+Sukabumi+Indah,+Bandar+Lampung&t=m&z=15&output=embed&iwloc=near"
               className="w-full h-full border-0 transition-all duration-500 hover:shadow-xl" 
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute -bottom-4 -right-4 bg-brand-lime text-brand-ink font-outfit font-bold px-4 py-2 border-2 border-brand-ink transform rotate-3 z-20 pointer-events-none hidden md:block">
              Titik Koordinat GCN
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
