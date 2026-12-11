import { Facebook, Instagram, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="p-8 lg:p-12 border-b border-brand-ink-muted">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Col */}
          <div className="flex flex-col">
            <span className="font-bebas text-[48px] text-white leading-none tracking-wider mb-2">GCN</span>
            <span className="font-outfit text-[10px] uppercase text-white/50 tracking-[0.2em] mb-6 block font-bold">
              Gurita Cyber Nusantara
            </span>
            <p className="font-jakarta text-[15px] text-brand-ink-muted leading-[1.6]">
              Membangun konektivitas internet tanpa batas untuk Indonesia. Jaringan fiber optic modern yang bisa Anda andalkan.
            </p>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col">
            <h4 className="font-outfit font-bold text-[16px] uppercase tracking-widest text-white mb-6">Paket</h4>
            <div className="flex flex-col gap-4">
              <Link to="/#paket" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Paket Starter</Link>
              <Link to="/#paket" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Paket Pro</Link>
              <Link to="/#paket" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Paket Ultra</Link>
              <Link to="/#paket" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">SOHO / Bisnis</Link>
            </div>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col">
            <h4 className="font-outfit font-bold text-[16px] uppercase tracking-widest text-white mb-6">Tentang GCN</h4>
            <div className="flex flex-col gap-4">
              <Link to="/about" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Profil Perusahaan</Link>
              <Link to="/#jangkauan" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Cek Jangkauan</Link>
              <Link to="/support" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Karir</Link>
              <Link to="/support" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Syarat & Ketentuan</Link>
            </div>
          </div>

          {/* Links 3 */}
          <div className="flex flex-col">
            <h4 className="font-outfit font-bold text-[16px] uppercase tracking-widest text-white mb-6">Dukungan</h4>
            <div className="flex flex-col gap-4">
              <Link to="/support" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Pusat Bantuan</Link>
              <Link to="/support" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Hubungi Kami</Link>
              <Link to="/support" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Lapor Gangguan</Link>
              <Link to="/support" className="font-jakarta text-[14px] text-brand-ink-muted hover:text-white transition-colors">Cek Tagihan</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[60px] min-h-[60px] flex items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-8">
          <span className="font-bebas text-xl hidden sm:block">GCN</span>
          <span className="font-outfit text-[10px] text-brand-ink-muted font-bold tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} Gurita Cyber Nusantara. All rights reserved.
          </span>
        </div>
        
        <div className="flex gap-6 font-outfit text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink-muted">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Facebook</a>
          <a href="#" className="hover:text-white transition-colors sm:block hidden">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
