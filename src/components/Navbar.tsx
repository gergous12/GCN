import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 h-[72px] min-h-[72px] flex items-center justify-between px-6 lg:px-12 border-b border-brand-border`}
      >
        <Link to="/" className="flex items-center gap-4">
          <img src="/GCN%20logo%20transparan.png" alt="GCN Logo" className="h-12 md:h-16 w-auto object-contain transform -translate-y-1.5" />
          <div className="flex flex-col justify-center gap-[3px]">
            <span className="font-outfit text-[11px] uppercase tracking-[0.22em] leading-none font-bold text-brand-ink">Gurita Cyber</span>
            <span className="font-outfit text-[11px] uppercase tracking-[0.22em] leading-none font-bold text-brand-ink">Nusantara</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-outfit text-[14px] font-medium">
          <Link to="/#beranda" className="text-brand-ink hover:text-brand-orange transition-colors">Beranda</Link>
          <Link to="/about" className="text-brand-ink hover:text-brand-orange transition-colors">Tentang Kami</Link>
          <Link to="/#paket" className="text-brand-ink hover:text-brand-orange transition-colors">Paket</Link>
          <Link to="/#jangkauan" className="text-brand-ink hover:text-brand-orange transition-colors">Jangkauan</Link>
          <Link to="/support" className="text-brand-ink hover:text-brand-orange transition-colors">Kontak Support</Link>
        </div>

        <div className="hidden md:block">
          <Link to="/#paket" className="bg-brand-orange hover:bg-[#E55300] text-white font-outfit font-semibold px-6 py-2.5 rounded-[4px] text-sm uppercase tracking-wider transition-transform hover:-translate-y-0.5 inline-block text-center">
            Daftar Sekarang
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-brand-ink"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Overlay Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white flex flex-col justify-center items-center">
          <button
            className="absolute top-6 right-6 p-4 text-brand-ink font-outfit font-bold text-xl"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            X
          </button>
          
          <div className="flex flex-col items-center gap-8">
            <Link to="/#beranda" className="font-bebas text-5xl text-brand-ink hover:text-brand-orange transition-colors" onClick={() => setIsMobileMenuOpen(false)}>BERANDA</Link>
            <Link to="/about" className="font-bebas text-5xl text-brand-ink hover:text-brand-orange transition-colors" onClick={() => setIsMobileMenuOpen(false)}>TENTANG KAMI</Link>
            <Link to="/#paket" className="font-bebas text-5xl text-brand-ink hover:text-brand-orange transition-colors" onClick={() => setIsMobileMenuOpen(false)}>PAKET</Link>
            <Link to="/#jangkauan" className="font-bebas text-5xl text-brand-ink hover:text-brand-orange transition-colors" onClick={() => setIsMobileMenuOpen(false)}>JANGKAUAN</Link>
            <Link to="/support" className="font-bebas text-5xl text-brand-ink hover:text-brand-orange transition-colors" onClick={() => setIsMobileMenuOpen(false)}>KONTAK</Link>
            
            <Link to="/#paket" onClick={() => setIsMobileMenuOpen(false)} className="mt-8 bg-brand-orange text-white font-outfit font-semibold px-8 py-4 rounded-[4px] text-lg w-full max-w-xs uppercase tracking-wider text-center">
              Daftar Sekarang
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
