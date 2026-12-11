import { HeadphonesIcon, LifeBuoy, FileText, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

export default function SupportPage() {
  const faqs = [
    {
      question: "Bagaimana cara melaporkan gangguan koneksi?",
      answer: "Anda dapat melaporkan gangguan koneksi melalui layanan pelanggan 24/7 kami via WhatsApp, atau dengan mengisi formulir laporan gangguan di widget portal dukungan."
    },
    {
      question: "Berapa lama estimasi perbaikan (SLA)?",
      answer: "Service Level Agreement (SLA) untuk pelanggan Paket Pro dan Ultra adalah maksimal 4 jam kerja. Untuk Paket Starter adalah maksimal 1x24 jam kerja sejak tiket laporan dibuat."
    },
    {
      question: "Apakah dikenakan biaya untuk kunjungan teknisi?",
      answer: "Kunjungan teknisi karena masalah jaringan atau perangkat bawaan dari GCN adalah gratis. Biaya mungkin dikenakan jika kerusakan disebabkan oleh kelalaian pelanggan (misal: kabel terputus karena renovasi rumah)."
    },
    {
      question: "Bagaimana cara mengganti password WiFi?",
      answer: "Hubungi tim support kami via WhatsApp dan sertakan nomor ID Pelanggan Anda. Kami dapat membantu mengubah konfigurasi password secara remote dalam waktu kurang dari 15 menit."
    }
  ];

  return (
    <div className="bg-brand-off-white min-h-screen">
      {/* Support Hero Section */}
      <section className="bg-brand-ink text-white py-20 px-6 lg:px-12 border-y border-brand-border">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-outfit text-[12px] font-bold uppercase tracking-[0.25em] text-brand-lime block mb-4">
                — Pusat Bantuan & Technical Support
              </span>
              <h1 className="font-bebas text-[64px] md:text-[96px] leading-[0.9] text-white m-0">
                KAMI SIAP<br/>
                MEMBANTU ANDA.
              </h1>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-jakarta text-[16px] text-white/80 max-w-sm mb-2 leading-relaxed"
            >
              Tim dukungan teknis GCN berdedikasi untuk memastikan konektivitas Anda tetap stabil dan optimal, 24 jam sehari, 7 hari seminggu.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Channels Grid */}
      <section className="px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 border border-brand-ink flex flex-col items-start gap-4 hover:shadow-xl transition-shadow"
          >
            <div className="bg-brand-lime p-3 rounded-full border border-brand-ink">
              <HeadphonesIcon size={24} className="text-brand-ink" />
            </div>
            <h3 className="font-outfit font-bold text-[20px] text-brand-ink">Live Chat / WA</h3>
            <p className="font-jakarta text-[14px] text-brand-ink-muted leading-relaxed">
              Respon cepat dalam hitungan menit untuk kendala ringan dan panduan setup.
            </p>
            <a href="https://wa.me/628979844316?text=Halo%20GCN,%20saya%20butuh%20bantuan%20teknis%20terkait%20internet%20saya." target="_blank" rel="noopener noreferrer" className="mt-auto bg-brand-orange hover:bg-[#E55300] text-white font-outfit font-bold px-6 py-3 rounded-[4px] text-sm uppercase tracking-wider transition-colors w-full block text-center">
              Hubungi WhatsApp
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-8 border border-brand-ink flex flex-col items-start gap-4 hover:shadow-xl transition-shadow"
          >
            <div className="bg-brand-yellow p-3 rounded-full border border-brand-ink">
              <LifeBuoy size={24} className="text-brand-ink" />
            </div>
            <h3 className="font-outfit font-bold text-[20px] text-brand-ink">Call Center</h3>
            <p className="font-jakarta text-[14px] text-brand-ink-muted leading-relaxed">
              Layanan darurat 24/7 dan eskalasi teknis tingkat lanjut langsung dengan agen kami.
            </p>
            <div className="mt-auto w-full pt-4 border-t border-brand-border">
              <span className="font-poppins font-bold text-[24px] text-brand-orange block">1500-GCN</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 border border-brand-ink flex flex-col items-start gap-4 hover:shadow-xl transition-shadow"
          >
            <div className="bg-brand-off-white p-3 rounded-full border border-brand-ink">
              <Wrench size={24} className="text-brand-ink" />
            </div>
            <h3 className="font-outfit font-bold text-[20px] text-brand-ink">Kunjungan Teknisi</h3>
            <p className="font-jakarta text-[14px] text-brand-ink-muted leading-relaxed">
              Jadwalkan kunjungan teknisi untuk pemeriksaan perangkat keras atau kabel optik di lokasi.
            </p>
            <a href="https://wa.me/628979844316?text=Halo%20GCN,%20saya%20ingin%20membuat%20tiket%20kunjungan%20teknisi." target="_blank" rel="noopener noreferrer" className="mt-auto border-2 border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-white font-outfit font-bold px-6 py-3 rounded-[4px] text-sm uppercase tracking-wider transition-colors w-full block text-center">
              Buat Tiket
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-8 border border-brand-ink flex flex-col items-start gap-4 hover:shadow-xl transition-shadow"
          >
            <div className="bg-brand-off-white p-3 rounded-full border border-brand-ink">
              <FileText size={24} className="text-brand-ink" />
            </div>
            <h3 className="font-outfit font-bold text-[20px] text-brand-ink">Panduan Mandiri</h3>
            <p className="font-jakarta text-[14px] text-brand-ink-muted leading-relaxed">
              Akses basis pengetahuan kami untuk cara restart router, ganti password, dan tips WiFi.
            </p>
            <a href="#faq" onClick={(e) => { e.preventDefault(); document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }); }} className="mt-auto border-2 border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-white font-outfit font-bold px-6 py-3 rounded-[4px] text-sm uppercase tracking-wider transition-colors w-full block text-center">
              Baca Artikel
            </a>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white px-6 lg:px-12 py-16 lg:py-24 border-y border-brand-border">
        <div className="max-w-4xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-[32px] md:text-[48px] text-brand-ink leading-tight m-0">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="font-jakarta text-[16px] text-brand-ink-muted mt-4">
              Pertanyaan yang sering diajukan terkait dukungan teknis.
            </p>
          </motion.div>

          <div className="flex flex-col gap-6">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 border border-brand-ink"
              >
                <h3 className="font-outfit font-bold text-[20px] text-brand-ink flex gap-4 items-start">
                  <span className="text-brand-orange font-poppins">{String(index + 1).padStart(2, '0')}.</span>
                  {faq.question}
                </h3>
                <p className="font-jakarta text-[15px] text-brand-ink-muted leading-relaxed mt-3 pl-[38px]">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
