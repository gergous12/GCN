import { Link } from 'react-router-dom';

export default function CTABand() {
  return (
    <section className="bg-brand-orange px-8 lg:px-12 py-20 border-b border-brand-ink">
      <div className="w-full flex flex-col items-start gap-8 justify-between lg:flex-row lg:items-center">
        <div>
          <h2 className="font-bebas text-[72px] md:text-[90px] text-white leading-[0.9] m-0">
            DAFTAR<br />
            SEKARANG.
          </h2>
        </div>
        
        <div className="flex flex-col items-start lg:items-end gap-6 max-w-sm">
          <p className="font-jakarta text-[16px] text-white/90 leading-relaxed text-left lg:text-right">
            Bergabunglah dengan ribuan keluarga dan bisnis yang telah beralih ke masa depan internet Indonesia.
          </p>
          <Link to="/#paket" className="bg-white hover:bg-brand-ink hover:text-white text-brand-ink border-2 border-brand-ink font-outfit font-bold text-[14px] uppercase tracking-widest px-8 py-4 transition-transform hover:-translate-y-0.5 rounded-[4px] whitespace-nowrap block text-center">
            Beralih ke GCN
          </Link>
        </div>
      </div>
    </section>
  );
}
