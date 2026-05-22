import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Check, ArrowRight, LayoutGrid, Shirt, Dumbbell, GlassWater } from 'lucide-react';
import Footer from '../components/Footer';

type Category = 'All' | 'Apparel' | 'Equipment' | 'Accessories';
const categories: Category[] = ['All', 'Apparel', 'Equipment', 'Accessories'];

const categoryIcons: Record<Category, React.ReactNode> = {
  All: <LayoutGrid size={16} />,
  Apparel: <Shirt size={16} />,
  Equipment: <Dumbbell size={16} />,
  Accessories: <GlassWater size={16} />,
};

const PadelRepublicCross = ({ color = '#FFFFFF', size = 10 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M7 1v12M1 7h12" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

interface MerchItem {
  id: number;
  category: 'Apparel' | 'Equipment' | 'Accessories';
  name: string;
  price: string;
  src: string;
  description: string;
  alt: string;
  features?: string[];
}

const merchItems: MerchItem[] = [
  {
    id: 1,
    category: 'Apparel',
    name: 'Republic Club Tee',
    price: 'PKR 3,500',
    src: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779470469/compressed_image_31_pm0eij.jpg',
    description: 'Crafted from a premium lightweight athletic blend, this tee offers maximum breathability and quick-dry comfort. Styled with a tailored fit and our iconic logo on the chest.',
    alt: 'Republic club tee shirt',
    features: ['Premium Breathable Fabric', 'Moisture-Wicking Tech', 'Athletic Crew Neck', 'Minimalist Logo Print']
  },
  {
    id: 2,
    category: 'Apparel',
    name: 'Republic Performance Cap',
    price: 'PKR 2,200',
    src: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779470101/compressed_image_30_jsgtco.jpg',
    description: 'A premium, moisture-wicking unstructured cap designed for active play. Features a ventilated design, adjustable strap, and detailed high-density club embroidery.',
    alt: 'Republic premium athletic cap',
    features: ['100% Durable Cotton Canvas', 'Adjustable Brass Buckle', 'Breathable Eyelets', 'Embroidered Signature Emblem']
  },
  {
    id: 3,
    category: 'Equipment',
    name: 'Republic Pro Padel Racket',
    price: 'PKR 45,000',
    src: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779470900/compressed_image_32_qdgwns.jpg',
    description: 'Championship-grade racket engineered for maximum power and surgical control. Features a high-tensile 12K carbon fiber face, a shock-absorbing soft EVA core, and a textured surface for enhanced spin.',
    alt: 'Republic Pro Padel Racket',
    features: ['12K Woven Carbon Fiber', 'Soft EVA Core Foam', 'Teardrop Balance Shape', 'Weight: 365g +/- 10g']
  },
  {
    id: 4,
    category: 'Equipment',
    name: 'Republic Yellow Balls (6-Pack)',
    price: 'PKR 3,600',
    src: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779471007/compressed_image_33_qneukr.jpg',
    description: 'Championship pressurized balls engineered for consistent bounce and responsiveness. Made with high-visibility, extra-durable woven felt to withstand intense matches on all court surfaces.',
    alt: 'Republic Yellow Balls pack of six',
    features: ['6-Pack Pressurized Balls', 'Tournament-Grade Elasticity', 'Extra-Durable Woven Felt', 'Consistent Rebound & Spin']
  },
  {
    id: 5,
    category: 'Accessories',
    name: 'Republic Insulated Water Bottle',
    price: 'PKR 3,800',
    src: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779469850/compressed_image_29_bkvq5w.jpg',
    description: 'Double-wall vacuum insulated stainless steel bottle designed to keep your drinks ice-cold for 24 hours. Finished with a durable matte powder coat and a leak-proof, easy-carry cap.',
    alt: 'Republic Travel Water Bottle',
    features: ['Double-Wall Vacuum Insulation', 'High-Grade 304 Stainless Steel', 'Matte Finish Grip', 'BPA-Free Leak-Proof Cap']
  },
  {
    id: 6,
    category: 'Accessories',
    name: 'Republic Plush Court Towel',
    price: 'PKR 3,200',
    src: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779469806/compressed_image_28_hxr2y8.jpg',
    description: 'Premium heavyweight jacquard towel crafted from ultra-soft, highly absorbent organic cotton. The perfect courtside companion to keep you dry and fresh during high-intensity matches.',
    alt: 'Republic Plush Towel',
    features: ['100% Ringspun Cotton', 'Heavyweight 550 GSM', 'Highly Absorbent & Soft', 'Woven Club Branding']
  }
];

export default function MerchPage() {
  const [filter, setFilter] = useState<Category>('All');
  const [selectedProduct, setSelectedProduct] = useState<MerchItem | null>(null);

  const filteredItems = filter === 'All' ? merchItems : merchItems.filter(i => i.category === filter);

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ══════════ HERO ══════════ */}
      <section className="relative overflow-hidden min-h-[35vh] md:min-h-[55vh] flex flex-col justify-end">
        {/* Background Image (no white overlay, crops above filter nav bar) */}
        <div className="absolute inset-0 z-0">
          {/* Desktop Image */}
          <img
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779460132/compressed_image_23_nisuzm.jpg"
            alt="Padel Republic merchandise lineup"
            className="hidden md:block w-full h-full object-cover animate-fade-in"
            style={{ objectPosition: 'center 50%' }}
          />
          {/* Mobile Image */}
          <img
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779461441/compressed_image_24_ecupxa.jpg"
            alt="Padel Republic merchandise lineup"
            className="block md:hidden w-full h-full object-cover animate-fade-in"
            style={{ objectPosition: 'center 50%' }}
          />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 px-6 md:px-12 lg:px-20 pb-10 pt-20 md:pb-12 md:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-5"
          >
            <PadelRepublicCross size={13} color="#FFFFFF" />
            <span className="luxury-label opacity-60" style={{ color: '#FFFFFF' }}>The Gear</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.75, ease: 'easeOut' }}
            className="font-display font-light leading-none mb-5"
            style={{ fontSize: 'clamp(56px, 12vw, 110px)', letterSpacing: '-0.02em', color: '#FFFFFF' }}
          >
            Merchandise
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="leading-relaxed"
            style={{ fontSize: '15px', maxWidth: '340px', color: 'rgba(255,255,255,0.75)' }}
          >
            Engineered for performance on the court,<br />
            designed for style in the city.
          </motion.p>
        </div>
      </section>

      {/* ══════════ FILTER BAR ══════════ */}
      <section className="relative z-10 px-4 md:px-12 lg:px-20 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <div
            className="flex items-center gap-1 md:gap-2.5 p-1 md:p-1.5 rounded-2xl"
            style={{
              background: '#143B1F',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <motion.button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  whileTap={{ scale: 0.96 }}
                  className="flex-1 md:flex-initial flex flex-col items-center justify-center gap-1 whitespace-nowrap transition-all duration-300 cursor-pointer border-none outline-none text-[9px] md:text-[10.5px] px-2.5 md:px-6 py-2.5 md:py-3 rounded-xl uppercase font-sans font-medium tracking-wider md:tracking-widest"
                  style={{
                    background: active ? '#FFFFFF' : 'transparent',
                    color: active ? '#1B4F2A' : 'rgba(255,255,255,0.45)',
                  }}
                >
                  <span className="transition-colors duration-300">{categoryIcons[cat]}</span>
                  <span>{cat}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ PRODUCT GRID ══════════ */}
      <section className="relative z-10 px-6 md:px-12 lg:px-20 pb-20">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {filter === 'All' ? (
              <motion.div
                key="all-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {(['Apparel', 'Equipment', 'Accessories'] as const).map((catName) => {
                  const itemsInCategory = merchItems.filter(item => item.category === catName);
                  return (
                    <div key={catName} className="space-y-4">
                      {/* Category Small Box */}
                      <div className="flex items-center gap-4">
                        <div 
                          className="px-4 py-2 rounded-xl flex items-center border" 
                          style={{ 
                            background: 'rgba(20,59,31,0.95)', 
                            borderColor: 'rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(8px)',
                          }}
                        >
                          <span className="text-[10px] font-bold tracking-widest text-white uppercase" style={{ fontFamily: 'Inter' }}>
                            {catName}
                          </span>
                        </div>
                        <div className="h-[1.5px] flex-grow bg-[#1B4F2A]/30" />
                      </div>

                      {/* Row of 2 items */}
                      <div className="grid grid-cols-2 gap-4 md:gap-6">
                        {itemsInCategory.map((item) => (
                          <motion.div
                            key={item.id}
                            layout
                            onClick={() => setSelectedProduct(item)}
                            className="group relative overflow-hidden rounded-3xl cursor-pointer flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 shadow-lg"
                            style={{
                              background: 'rgba(20,59,31,0.95)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              backdropFilter: 'blur(16px)',
                              WebkitBackdropFilter: 'blur(16px)',
                            }}
                          >
                            {/* Media (Image - Fixed 1:1 Aspect Ratio) */}
                            <div className="relative w-full aspect-square overflow-hidden bg-black/20">
                              <img
                                src={item.src}
                                alt={item.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                              />
                            </div>

                            {/* Details (Only Product Name and Price) */}
                            <div className="p-4 sm:p-5 flex flex-col gap-2 justify-center">
                              <h3 className="font-display font-light text-white text-sm sm:text-lg leading-tight group-hover:text-white/90 transition-colors">
                                {item.name}
                              </h3>
                              <span className="font-sans font-bold text-white text-sm sm:text-base bg-white/15 px-3 py-1 rounded-lg border border-white/10 self-start">
                                {item.price}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key={filter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.45, ease: 'easeOut' }}
                    onClick={() => setSelectedProduct(item)}
                    className="group relative overflow-hidden rounded-3xl cursor-pointer flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 shadow-lg h-full"
                    style={{
                      background: 'rgba(20,59,31,0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                    }}
                  >
                    {/* Media (Image preview - Fixed 1:1 Aspect Ratio) */}
                    <div className="relative w-full aspect-square overflow-hidden bg-black/20">
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#143B1F]/60 via-transparent to-transparent pointer-events-none" />

                      {/* Tag badge */}
                      <div className="absolute top-4 left-4">
                        <span
                          style={{
                            fontFamily: 'Inter',
                            fontSize: '8.5px',
                            fontWeight: 600,
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: '#FFFFFF',
                            background: '#1B4F2A',
                            borderRadius: '100px',
                            padding: '5px 12px',
                            border: '1px solid rgba(255,255,255,0.12)',
                          }}
                        >
                          {item.category}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-5 flex flex-col justify-between flex-grow">
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <h3 className="font-display font-light text-white text-lg sm:text-xl leading-snug group-hover:text-white/90 transition-colors">
                            {item.name}
                          </h3>
                          <span className="font-sans font-bold text-white text-sm sm:text-base whitespace-nowrap bg-white/15 px-3.5 py-1 rounded-lg border border-white/10 shadow-sm">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-white/45 text-[12.5px] leading-relaxed mt-2 line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 mt-4 text-[10px] sm:text-xs font-semibold tracking-wider text-white uppercase group-hover:gap-3 transition-all duration-300">
                        <span>View Details</span>
                        <ArrowRight size={13} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ══════════ FRONT DESK NOTICE ══════════ */}
      <section className="relative z-10 px-6 md:px-12 lg:px-20 pb-20">
        <div className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-10 text-center" style={{ background: 'rgba(20,59,31,0.95)', border: '1px solid rgba(255,255,255,0.06)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <div className="flex items-center justify-center gap-2 mb-3">
            <ShoppingBag size={18} className="text-white/70" />
            <span className="luxury-label opacity-75">Club Collection</span>
          </div>
          <h2 className="font-display font-light text-white text-2xl sm:text-3xl mb-3">Available at the Front Desk</h2>
          <p className="text-white/50 text-sm max-w-lg mx-auto leading-relaxed">
            All Padel Republic merchandise items are exclusively available for purchase and collection at our Phase 5 D.H.A club reception desk. Stop by before or after your court session to explore our complete collection.
          </p>
        </div>
      </section>

      {/* ══════════ PRODUCT DETAIL MODAL ══════════ */}
      <AnimatePresence>
        {selectedProduct && (
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-[#143B1F] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition-colors border border-white/10"
              >
                <X size={16} />
              </button>

              {/* Product Image */}
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-full bg-black/20 relative">
                <img
                  src={selectedProduct.src}
                  alt={selectedProduct.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-sans text-[9px] font-bold tracking-widest text-[#FFFFFF]/50 uppercase">
                    {selectedProduct.category}
                  </span>
                  <h3 className="font-display font-light text-white text-2xl sm:text-3xl mt-1 leading-snug">
                    {selectedProduct.name}
                  </h3>
                  <div className="text-xl font-sans font-bold text-white mt-2">
                    {selectedProduct.price}
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mt-4">
                    {selectedProduct.description}
                  </p>

                  {selectedProduct.features && selectedProduct.features.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-[10px] font-bold tracking-wider text-white/40 uppercase mb-2">Specifications</h4>
                      <ul className="space-y-1.5">
                        {selectedProduct.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-white/70 text-xs">
                            <Check size={12} className="text-[#FFFFFF] flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <a
                    href={`https://wa.me/923256002777?text=Hi,%20I'm%20interested%20in%20inquiring%20about%20the%20${encodeURIComponent(selectedProduct.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1B4F2A] hover:bg-[#143B1F] text-white font-semibold py-3 px-6 rounded-full transition-colors text-xs tracking-wider uppercase border border-white/10"
                  >
                    <ShoppingBag size={14} />
                    Inquire on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
