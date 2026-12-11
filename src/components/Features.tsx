import { Activity, ShieldCheck, Zap, HeadphonesIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function Features() {
  const features = [
    {
      num: '01',
      icon: <Zap size={24} className="text-brand-ink" />,
      title: 'Fiber 100%',
      desc: 'Koneksi simetris tanpa hambatan. Download dan upload sepadan, tanpa throttle atau batasan kuota harian.'
    },
    {
      num: '02',
      icon: <Activity size={24} className="text-brand-ink" />,
      title: 'Stabil & Anti-Lag',
      desc: 'Ping rendah untuk gaming, video conference HD tanpa putus. Jalur routing optimal di seluruh Sumatra dan Jawa.'
    },
    {
      num: '03',
      icon: <ShieldCheck size={24} className="text-brand-ink" />,
      title: 'Keamanan Tingkat Lanjut',
      desc: 'Dilengkapi proteksi DDoS dasar dan firewall untuk memastikan jaringan rumah tangga dan bisnis tetap aman.'
    },
    {
      num: '04',
      icon: <HeadphonesIcon size={24} className="text-brand-ink" />,
      title: 'Support Lokal 24/7',
      desc: 'Teknisi lokal kami siap membantu kapan pun Anda butuhkan. Tidak perlu lempar tiket sana-sini.'
    }
  ];

  return (
    <section className="bg-white p-8 lg:p-12 border-b border-brand-border">
      <div className="w-full">
        <h2 className="font-outfit font-bold text-[32px] md:text-[48px] text-brand-ink leading-tight mb-16 max-w-lg">
          Kenapa Harus GCN?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {features.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col items-start gap-4"
            >
              <div className="flex justify-between w-full items-start mb-2">
                <div className="font-bebas text-[64px] text-[#000000] leading-none select-none">
                  {item.num}
                </div>
                <div className="bg-brand-lime p-3 rounded-full border border-brand-ink">
                  {item.icon}
                </div>
              </div>
              
              <h3 className="font-outfit font-bold text-[20px] text-brand-ink leading-tight">
                {item.title}
              </h3>
              
              <p className="font-jakarta text-[14px] text-brand-ink-muted leading-[1.6]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
