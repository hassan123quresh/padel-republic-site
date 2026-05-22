import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

import Footer from '../components/Footer';

const PadelRepublicCross = ({ color = '#FFFFFF', size = 10 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M7 1v12M1 7h12" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);



export default function LocationPage() {
  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ══════════ HERO ══════════ */}
      <section className="relative overflow-hidden min-h-[35vh] md:min-h-[55vh]">
        {/* Background Image (no white overlay) */}
        <div className="absolute inset-0 z-0">
          {/* Desktop Image */}
          <img
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779460132/compressed_image_23_nisuzm.jpg"
            alt="Padel Republic cafe entrance"
            className="hidden md:block w-full h-full object-cover"
            style={{ objectPosition: 'center 40%' }}
          />
          {/* Mobile Image */}
          <img
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779461441/compressed_image_24_ecupxa.jpg"
            alt="Padel Republic cafe entrance"
            className="block md:hidden w-full h-full object-cover"
            style={{ objectPosition: 'center 40%' }}
          />
        </div>

        {/* Hero content — consistent 16px horizontal padding on mobile */}
        <div className="relative z-10 flex flex-col justify-end h-full px-4 md:px-12 lg:px-20 pb-10 pt-20 md:pb-12 md:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-4"
          >
            <PadelRepublicCross size={13} color="#FFFFFF" />
            <span className="luxury-label opacity-60" style={{ color: '#FFFFFF' }}>Find Us</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.75, ease: 'easeOut' }}
            className="font-display font-light leading-none mb-4"
            style={{ fontSize: 'clamp(52px, 13vw, 120px)', letterSpacing: '-0.02em', color: '#FFFFFF' }}
          >
            Location
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="leading-relaxed"
            style={{ fontSize: '14px', maxWidth: '300px', color: 'rgba(255,255,255,0.75)' }}
          >
            Premium indoor padel hub,<br />located at D.H.A Phase 5.
          </motion.p>
        </div>
      </section>

      {/* ══════════ MAP + INFO ══════════ */}
      {/* px-4 on mobile gives 16px on each side — safe on all phones */}
      <section className="relative z-10 px-4 md:px-8 lg:px-20 py-8 md:py-16">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-start">

          {/* Map iframe */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="w-full overflow-hidden rounded-2xl"
            style={{
              border: '1px solid rgba(27,79,42,0.12)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
              aspectRatio: '4/3',
            }}
          >
            <iframe
              src="https://maps.google.com/maps?q=31.475147,74.4011855&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Padel Republic Google Map"
            ></iframe>
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
            className="w-full flex flex-col gap-4"
          >
            {/* Address */}
            <div
              className="w-full rounded-2xl p-5"
              style={{
                background: 'rgba(20,59,31,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.12)' }}
                >
                  <MapPin size={15} color="#FFFFFF" />
                </div>
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.45)',
                  }}
                >
                  Address
                </span>
              </div>
              <p
                className="font-display font-light text-white"
                style={{ fontSize: 'clamp(18px, 4.5vw, 24px)', lineHeight: 1.35, letterSpacing: '-0.01em' }}
              >
                Lane Ring Road, behind Zakir Tikka Service, Extension Phase 5 D.H.A
              </p>
              <p style={{ fontFamily: 'Inter', fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>
                Lahore, Pakistan
              </p>
              <a
                href="https://maps.app.goo.gl/pKc5cz7UvndbWfi2A?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3"
                style={{
                  fontFamily: 'Inter',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                }}
              >
                <PadelRepublicCross color="#FFFFFF" size={9} />
                Get Directions
              </a>
            </div>

            {/* Contact */}
            <div
              className="w-full rounded-2xl p-5"
              style={{
                background: 'rgba(20,59,31,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
              }}
            >
              <div className="flex flex-col gap-4">
                <a
                  href="tel:+14155551234"
                  className="flex items-center gap-3"
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="flex items-center justify-center rounded-full flex-shrink-0"
                    style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.12)' }}
                  >
                    <Phone size={14} color="#FFFFFF" />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Inter', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>
                      Reservations
                    </p>
                    <p style={{ fontFamily: 'Inter', fontSize: '13px', fontWeight: 500, color: '#FFFFFF' }}>
                      +1 (415) 555-1234
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:hello@padelrepublic.com"
                  className="flex items-center gap-3"
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="flex items-center justify-center rounded-full flex-shrink-0"
                    style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.12)' }}
                  >
                    <Mail size={14} color="#FFFFFF" />
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Inter', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>
                      Email Us
                    </p>
                    <p style={{ fontFamily: 'Inter', fontSize: '13px', fontWeight: 500, color: '#FFFFFF' }}>
                      hello@padelrepublic.com
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>




      <Footer />
    </div>
  );
}
