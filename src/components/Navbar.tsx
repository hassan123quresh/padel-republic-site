import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, MapPin } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface NavbarProps {
  transparent?: boolean;
}

const PadelRepublicLogo = ({ theme = 'light' }: { theme?: 'light' | 'dark' }) => (
  <Link 
    to="/" 
    className="flex items-center gap-2 group"
    style={{ 
      filter: theme === 'light' 
        ? 'drop-shadow(0px 2px 10px rgba(0, 0, 0, 0.9)) drop-shadow(0px 6px 24px rgba(0, 0, 0, 0.75))' 
        : 'none' 
    }}
  >
    <img 
      src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779447424/ChatGPT_Image_May_22_2026_03_54_42_PM_ankdon.png" 
      alt="Padel Republic Logo" 
      className={`h-8 md:h-11 w-auto transition-all duration-300 ${theme === 'light' ? 'invert brightness-0' : 'brightness-0 opacity-85 hover:opacity-100'}`}
    />
  </Link>
);

const PadelRepublicCross = ({ color = '#FFFFFF', size = 14 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M10 2v16M2 10h16" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke={color} strokeWidth="0.7" strokeLinecap="round" opacity="0.5" />
  </svg>
);

export default function Navbar({ transparent = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { openBookingModal, isBookingOpen } = useBooking();

  const [isMobile, setIsMobile] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  const isWhitePage = location.pathname === '/merch' || location.pathname === '/location';
  const isHomePage = location.pathname === '/';
  const effectiveTransparent = transparent || isWhitePage || isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Update scrolled state for background transparency
      setScrolled(currentScrollY > 40);

      // Smart header: hide on scroll down, show on scroll up
      // Only hide if we've scrolled more than a small threshold to avoid flicker
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    
    handleScroll();
    handleResize();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // On mobile, we always want it transparent at top to "merge".
  // On desktop, we follow the 'transparent' prop.
  // Hide background/border when menu is open so it overlays cleanly.
  const isScrolledOrSolid = (scrolled || (!effectiveTransparent && !isMobile)) && !menuOpen;

  const logoTheme = (isWhitePage && isScrolledOrSolid) ? 'dark' : 'light';

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { label: 'Home',     path: '/' },
    { label: 'Merch',    path: '/merch' },
    { label: 'Location', path: '/location' },
  ];

  return (
    <>
      {/* ── Desktop Navbar ─────────────────────────── */}
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ 
          y: (visible || menuOpen) ? 0 : -80, 
          opacity: (visible || menuOpen) ? 1 : 0 
        }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: isScrolledOrSolid
            ? (isWhitePage 
                ? (isMobile ? 'rgba(255, 255, 255, 0.82)' : 'rgba(255, 255, 255, 0.92)')
                : (isMobile ? 'rgba(27, 79, 42, 0.8)' : 'rgba(27, 79, 42, 0.92)'))
            : 'transparent',
          backdropFilter: isScrolledOrSolid ? 'blur(20px) saturate(180%)' : 'none',
          WebkitBackdropFilter: isScrolledOrSolid ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: isScrolledOrSolid
            ? (isWhitePage ? '1px solid rgba(27, 79, 42, 0.08)' : '1px solid rgba(255,255,255,0.08)')
            : '1px solid transparent',
        }}
      >
        <div
          className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between"
          style={{ height: '72px' }}
        >
          <PadelRepublicLogo theme={logoTheme} />

          {/* Center nav links — desktop only */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="transition-colors duration-300"
                style={{
                  fontFamily: 'Inter',
                  fontSize: '10.5px',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: location.pathname === link.path
                    ? ((isWhitePage && isScrolledOrSolid) ? '#1B4F2A' : '#FFFFFF')
                    : ((isWhitePage && isScrolledOrSolid) ? 'rgba(27, 79, 42, 0.55)' : 'rgba(255, 255, 255, 0.55)'),
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={openBookingModal}
              className={isWhitePage && isScrolledOrSolid ? "btn-dark-nav hidden md:inline-flex" : "btn-primary hidden md:inline-flex"}
              style={{ padding: '10px 22px', fontSize: '10px' }}
            >
              Book a Court
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="md:hidden flex items-center justify-center rounded-full border transition-all duration-300"
              style={{
                width: '40px',
                height: '40px',
                borderColor: isWhitePage && isScrolledOrSolid ? 'rgba(27, 79, 42, 0.15)' : 'rgba(255,255,255,0.18)',
                color: isWhitePage && isScrolledOrSolid ? '#1B4F2A' : '#ffffff',
                backgroundColor: isWhitePage && isScrolledOrSolid ? 'rgba(27, 79, 42, 0.08)' : 'rgba(27, 79, 42, 0.35)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                boxShadow: isWhitePage && isScrolledOrSolid 
                  ? 'none' 
                  : '0 4px 16px rgba(0, 0, 0, 0.65), 0 8px 32px rgba(0, 0, 0, 0.5)',
              }}
            >
              {menuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Full-screen Menu Overlay ─────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: 'rgba(27,79,42,0.97)', backdropFilter: 'blur(32px)' }}
          >
            {/* Links */}
            <div className="text-center space-y-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.07, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="block font-display font-light transition-colors duration-300 py-2"
                    style={{
                      fontSize: 'clamp(44px, 10vw, 72px)',
                      color: location.pathname === link.path ? '#FFFFFF' : '#ffffff',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.4 }}
                className="pt-8"
              >
                <button onClick={() => { setMenuOpen(false); openBookingModal(); }} className="btn-luxury">
                  <PadelRepublicCross size={11} />
                  Book a Court
                </button>
              </motion.div>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-10 text-center">
              <p style={{ fontFamily: 'Inter', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase' }}>
                Padel Republic
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile Floating Bottom Nav ─────────────────── */}
      <div className="md:hidden">
        <AnimatePresence>
          {!isBookingOpen && (
            <motion.div
              initial={{ x: '-50%', y: 80, opacity: 0 }}
              animate={{ x: '-50%', y: 0, opacity: 1 }}
              exit={{ x: '-50%', y: 80, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="mobile-nav"
              style={{ padding: '8px 12px', gap: '4px' }}
            >
              {/* Far Left: Instagram */}
              <a
                href="https://www.instagram.com/padelrepublicpk/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center transition-all duration-300"
                style={{ width: '44px', color: 'rgba(255,255,255,0.85)' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span style={{ fontSize: '7px', textTransform: 'uppercase', marginTop: '3px', opacity: 0.6 }}>Insta</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/923256002777"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center transition-all duration-300"
                style={{ width: '44px', color: 'rgba(255,255,255,0.85)' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.706 1.463h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span style={{ fontSize: '7px', textTransform: 'uppercase', marginTop: '3px', opacity: 0.6 }}>WhatsApp</span>
              </a>

              {/* Center: Book a Court CTA */}
              <button 
                onClick={openBookingModal} 
                className="btn-primary" 
                style={{ 
                  padding: '9px 12px', 
                  fontSize: '8.5px', 
                  margin: '0 2px',
                  whiteSpace: 'nowrap'
                }}
              >
                <PadelRepublicCross color="#1B4F2A" size={9} />
                Book a Court
              </button>

              {/* Merch */}
              <Link
                to="/merch"
                className="flex flex-col items-center justify-center transition-all duration-300"
                style={{
                  width: '44px',
                  color: location.pathname === '/merch' ? '#FFFFFF' : 'rgba(255,255,255,0.85)',
                }}
              >
                <ShoppingBag size={16} />
                <span style={{ fontSize: '7px', textTransform: 'uppercase', marginTop: '3px', opacity: location.pathname === '/merch' ? 1 : 0.6 }}>Merch</span>
              </Link>

              {/* Location */}
              <Link
                to="/location"
                className="flex flex-col items-center justify-center transition-all duration-300"
                style={{
                  width: '44px',
                  color: location.pathname === '/location' ? '#FFFFFF' : 'rgba(255,255,255,0.85)',
                }}
              >
                <MapPin size={16} />
                <span style={{ fontSize: '7px', textTransform: 'uppercase', marginTop: '3px', opacity: location.pathname === '/location' ? 1 : 0.6 }}>Visit</span>
              </Link>


            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
