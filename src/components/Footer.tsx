import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#143B1F] border-t border-[rgba(255,255,255,0.1)] pt-10 pb-32 md:pb-10 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="text-[12px] tracking-[0.2em] uppercase font-semibold text-white">
              Padel Republic
            </span>
            <p className="text-white/40 text-[13px] leading-relaxed max-w-xs font-light font-sans">
              Premium indoor padel hub, professional coaching, and a vibrant community. Designed for the game, built for the culture.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="luxury-label mb-4" style={{ fontSize: '10px', letterSpacing: '0.2em' }}>Navigate</p>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', path: '/' },
                { label: 'Merch', path: '/merch' },
                { label: 'Location', path: '/location' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/50 hover:text-white text-[13px] font-sans font-light transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="luxury-label mb-4" style={{ fontSize: '10px', letterSpacing: '0.2em' }}>Social</p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://www.instagram.com/padelrepublicpk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-white text-[13px] font-sans font-light transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923256002777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-white text-[13px] font-sans font-light transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.706 1.463h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="luxury-label mb-4" style={{ fontSize: '10px', letterSpacing: '0.2em' }}>Contact</p>
            <ul className="space-y-2.5 font-sans font-light">
              <li className="text-white/50 text-[13px]">
                hello@padelrepublic.com
              </li>
              <li className="text-white/50 text-[13px]">
                +92 325 6002777
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(255,255,255,0.08)] pt-6 flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <p className="text-white/20 text-[11px] tracking-[0.1em]">
            © 2025 Padel Republic. All rights reserved.
          </p>
          <p className="text-white/20 text-[11px] tracking-[0.1em]">
            Great matches deserve great company.
          </p>
        </div>

        {/* Huge Centered Logo at the very end */}
        <div className="flex justify-center mt-6">
          <img 
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779447424/ChatGPT_Image_May_22_2026_03_54_42_PM_ankdon.png" 
            alt="Padel Republic Logo" 
            className="w-full max-w-[600px] h-auto brightness-0 invert opacity-95 pointer-events-none select-none"
          />
        </div>
      </div>
    </footer>
  );
}
