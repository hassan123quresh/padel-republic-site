import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const assetsToPreload = [
  // Key Videos
  { type: 'video', url: 'https://res.cloudinary.com/dacyy7rkn/video/upload/v1778412330/0510.compressed_klgvth.mp4' },
  { type: 'video', url: 'https://res.cloudinary.com/dacyy7rkn/video/upload/v1779445836/Rallies_brewing_and_coffees_flowing_PadelRepublic_IndoorPadel_Padel_Lahore_Coffee.compressed_vok2b5.mp4' },
  // Key Images
  { type: 'image', url: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779447424/ChatGPT_Image_May_22_2026_03_54_42_PM_ankdon.png' },
  { type: 'image', url: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779451113/Untitled_design_38_ih58nv.png' },
  { type: 'image', url: 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779451120/Untitled_design_37_hoahun.png' },
  { type: 'image', url: '/images/croissant.jpg' },
  { type: 'image', url: '/images/lotus-cheesecake.jpg' },
  { type: 'image', url: '/images/strawberry-matcha.jpg' },
  { type: 'image', url: '/images/iced-mocha.jpg' },
  { type: 'image', url: '/images/cafe-interior.jpg' },
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [preloadProgress, setPreloadProgress] = useState(0);

  // Lock body scroll on mount, restore on unmount
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Preload assets in the background
  useEffect(() => {
    let loadedCount = 0;
    const totalCount = assetsToPreload.length;

    const updateProgress = () => {
      loadedCount++;
      setPreloadProgress(Math.round((loadedCount / totalCount) * 100));
    };

    assetsToPreload.forEach((asset) => {
      if (asset.type === 'image') {
        const img = new Image();
        img.src = asset.url;
        img.onload = updateProgress;
        img.onerror = updateProgress;
      } else if (asset.type === 'video') {
        // Fetch to trigger browser cache preloading
        fetch(asset.url, { mode: 'no-cors' })
          .then(updateProgress)
          .catch(updateProgress);
      }
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] bg-[#1B4F2A] flex items-center justify-center overflow-hidden select-none pointer-events-none"
    >
      {/* Intro Video - plays once, no controls */}
      <video
        src="https://res.cloudinary.com/dacyy7rkn/video/upload/v1779452142/Weekend_ready_%EF%B8%8F_PadelRepublic_Lahore_Padel_IndoorPadel.compressed_-_Trim_harp7c.mp4"
        autoPlay
        muted
        playsInline
        onCanPlay={() => setIsVideoReady(true)}
        onEnded={onComplete}
        className={`w-full h-full object-cover transition-opacity duration-700 pointer-events-none ${
          isVideoReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Brand watermark / Loading progress indicator */}
      {!isVideoReady && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-auto">
          <div className="w-12 h-12 border-t-2 border-r-2 border-white rounded-full animate-spin" />
          <p className="font-sans text-[10px] tracking-[0.2em] text-white/60 uppercase">
            Loading Experience {preloadProgress}%
          </p>
        </div>
      )}
    </motion.div>
  );
}
