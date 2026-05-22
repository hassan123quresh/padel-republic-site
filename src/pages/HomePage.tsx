import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Volume2, VolumeX, ChevronLeft, ChevronRight, X, Shield, TrendingUp, Users, Zap, MapPin, Share2, Check } from 'lucide-react';

import Footer from '../components/Footer';
import { useBooking } from '../context/BookingContext';



const PadelRepublicCross = ({ color = '#FFFFFF', size = 16 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M10 2v16M2 10h16" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke={color} strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
  </svg>
);

interface ClubCultureVideo {
  video_id: string;
  video_url: string;
  tag_label: string;
  court_info: {
    name: string;
    status: string;
    activity: string;
  };
}

const clubCultureVideos: ClubCultureVideo[] = [
  {
    video_id: 'vid_01',
    video_url: 'https://res.cloudinary.com/dacyy7rkn/video/upload/v1779445841/Padel_Republic_X_Mysa_padelrepublicpk.compressed_bgpxhe.mp4',
    tag_label: 'Collab',
    court_info: {
      name: 'Court 1 - Panoramic',
      status: 'Spotted',
      activity: 'Event Match'
    }
  },
  {
    video_id: 'vid_02',
    video_url: 'https://res.cloudinary.com/dacyy7rkn/video/upload/v1779445841/salman.hassan.official_anchor_from_dunyanews.tv_spotted_%EF%B8%8F.compressed_uoooqy.mp4',
    tag_label: 'Dunyanews Anchor',
    court_info: {
      name: 'Court 2 - Indoor Dome',
      status: 'Live Action',
      activity: 'Community Match'
    }
  },
  {
    video_id: 'vid_03',
    video_url: 'https://res.cloudinary.com/dacyy7rkn/video/upload/v1779445835/AQM03iXCdQ6U9dIc-92lusAcSzC0FsGbgPkb5r2xE_wPeKfUf9hN6MloZrHfXR4rJuwnTbQW3eosyhXr5ovVDgUMvYB4gByfrJFrcZI.compressed_jwznyw.mp4',
    tag_label: 'Rally Play',
    court_info: {
      name: 'Court 3 - Single Arena',
      status: 'Spotted',
      activity: 'Practice Match'
    }
  },
  {
    video_id: 'vid_04',
    video_url: 'https://res.cloudinary.com/dacyy7rkn/video/upload/v1779445834/Book_your_green_courts_now_PadelRepublicContact_us_at_92_325_6002777_IndoorPadel_Padel.compressed_xipjo7.mp4',
    tag_label: 'Hot Match',
    court_info: {
      name: 'Court 1 - Panoramic',
      status: 'Currently Active',
      activity: 'Advanced Rally'
    }
  },
  {
    video_id: 'vid_05',
    video_url: 'https://res.cloudinary.com/dacyy7rkn/video/upload/v1779445831/Beat_the_heat_in_this_hot_weather_all_day_long_on_the_greenest_courts_in_town_IndoorPa.compressed_jczp3m.mp4',
    tag_label: 'Summer Play',
    court_info: {
      name: 'Court 2 - Indoor Dome',
      status: 'Climate Controlled',
      activity: 'All Levels'
    }
  }
];

const ModalVideo = ({ src }: { src: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.volume = 1.0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log('Modal video play prevented:', error);
        });
      }
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      controls
      playsInline
      loop
      className="w-full h-full object-cover"
    />
  );
};

const ClubCultureCard = ({ 
  video, 
  isMuted, 
  onMuteChange, 
  onClick 
}: { 
  video: ClubCultureVideo; 
  isMuted: boolean; 
  onMuteChange: (muted: boolean) => void; 
  onClick?: () => void 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log('Playback prevented:', error);
        });
      }
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      if (!isMuted) {
        videoRef.current.volume = 1.0;
        // Reinforce playback when unmuted to resolve browser pause-on-unmute policies
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(err => {
            console.log('Playback error after unmute:', err);
          });
        }
      }
    }
  }, [isMuted]);

  const handleVolumeToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMuteChange(!isMuted);
  };

  const handlePlayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(err => console.log(err));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      onClick={onClick}
      className="flex-shrink-0 w-[270px] md:w-[290px] rounded-3xl overflow-hidden shadow-lg bg-black flex flex-col transition-all duration-500 hover:shadow-2xl md:hover:-translate-y-2 group border-4 border-[#1B4F2A] cursor-pointer"
    >
      {/* Video Container (9:16 aspect ratio) */}
      <div className="relative w-full aspect-[9/16] overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={video.video_url}
          playsInline
          loop
          autoPlay
          defaultMuted
          className="w-full h-full object-cover transition-transform duration-700 max-md:group-hover:scale-105"
        />
        {/* Top Overlays */}
        <div className="absolute inset-x-0 top-0 p-4 flex justify-between items-start bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
          {/* Action/Status tag */}
          <span className="font-sans text-[9px] font-semibold tracking-wider text-white bg-[#1B4F2A] px-2.5 py-1 rounded-full uppercase shadow-sm">
            {video.tag_label}
          </span>
          
          {/* Controls - Always Visible */}
          <div className="flex flex-col gap-2 pointer-events-auto">
            {/* Mute toggle button */}
            <button
              onClick={handleVolumeToggle}
              className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors duration-300 backdrop-blur-sm cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
            {/* Play/Pause toggle button */}
            <button
              onClick={handlePlayToggle}
              className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors duration-300 backdrop-blur-sm cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function HomePage() {
  const { openBookingModal } = useBooking();
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [unmutedVideoId, setUnmutedVideoId] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);

  const handleShareLocation = () => {
    const url = 'https://maps.app.goo.gl/pKc5cz7UvndbWfi2A?g_st=aw';
    const shareData = {
      title: 'Padel Republic Lahore',
      text: 'Lane Ring Road, behind Zakir Tikka Service, Extension Phase 5 D.H.A, Lahore.',
      url
    };

    if (navigator.share) {
      navigator.share(shareData).catch((err) => {
        navigator.clipboard.writeText(url).then(() => {
          setShareCopied(true);
          setTimeout(() => setShareCopied(false), 2000);
        });
      });
    } else {
      navigator.clipboard.writeText(url).then(() => {
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2000);
      });
    }
  };

  // Auto-scroll on mobile view
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let intervalId: NodeJS.Timeout;

    const startAutoScroll = () => {
      intervalId = setInterval(() => {
        const isMobile = window.innerWidth < 768;
        if (!isMobile) return; // Only auto-scroll in mobile view
        if (unmutedVideoId !== null) return; // Pause auto-scroll if any video is unmuted!

        const cardWidth = 270 + 16; // w-[270px] + gap-4
        const maxScroll = container.scrollWidth - container.clientWidth;
        
        if (container.scrollLeft >= maxScroll - 10) {
          // Scroll back to start
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Scroll to next card
          container.scrollTo({ left: container.scrollLeft + cardWidth, behavior: 'smooth' });
        }
      }, 3000);
    };

    startAutoScroll();
    return () => clearInterval(intervalId);
  }, [unmutedVideoId]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        const cardWidth = 270;
        const gap = 16; // gap-4
        const scrollAmount = cardWidth + gap;
        container.scrollTo({
          left: direction === 'left' ? container.scrollLeft - scrollAmount : container.scrollLeft + scrollAmount,
          behavior: 'smooth',
        });
      } else {
        const { scrollLeft, clientWidth } = container;
        const scrollAmount = clientWidth * 0.75;
        container.scrollTo({
          left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
          behavior: 'smooth',
        });
      }
    }
  };
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroImgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [appLoading, setAppLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      return (window as any).__loadingComplete !== true;
    }
    return true;
  });

  useEffect(() => {
    if (!appLoading) return;

    const handleComplete = () => {
      setAppLoading(false);
    };

    window.addEventListener('loading-complete', handleComplete);
    return () => {
      window.removeEventListener('loading-complete', handleComplete);
    };
  }, [appLoading]);


  return (
    <div className="bg-[#1B4F2A]">

      {/* ════════════════════════════════════════════
          SECTION 1 — HERO
      ════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden flex items-end mt-0"
      >
        {/* Mobile Video */}
        <div className="absolute inset-0 z-0 origin-center block md:hidden">
          {!appLoading && (
            <video
              src="https://res.cloudinary.com/dacyy7rkn/video/upload/v1779445836/Rallies_brewing_and_coffees_flowing_PadelRepublic_IndoorPadel_Padel_Lahore_Coffee.compressed_vok2b5.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center pointer-events-none"
            />
          )}
        </div>

        {/* Parallax background */}
        <motion.div
          style={{ scale: heroImgScale }}
          className="absolute inset-0 z-0 origin-center hidden md:block"
        >
          <img
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779478339/compressed_image_35_rev0pp.jpg"
            alt="Padel Republic Desktop Hero"
            className="w-full h-full object-cover object-center pointer-events-none"
          />
          {/* Subtle dark gradient overlay to ensure text contrast and luxury feel */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 z-10" />
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-24 hidden md:flex justify-start items-end"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-col gap-6 max-w-2xl text-left"
          >
            {/* Small premium tag */}
            <div className="flex items-center gap-2">
              <PadelRepublicCross size={10} color="#FFFFFF" />
              <span className="luxury-label" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>
                Welcome to the Republic
              </span>
            </div>
            
            {/* Luxury Hero Title */}
            <h1 
              className="font-display font-light text-white leading-[1.1]" 
              style={{ fontSize: 'clamp(44px, 4.5vw, 68px)', letterSpacing: '-0.02em' }}
            >
              Own the Court.
            </h1>
            
            {/* Subtext */}
            <p className="font-sans text-white/70 text-sm md:text-base max-w-md font-light leading-relaxed">
              Step inside the glass at Lahore's premier indoor padel hub. Book a private slot with your squad or join an open match instantly.
            </p>
            
            {/* CTA Button without "+" icon */}
            <div className="pt-2">
              <button 
                onClick={openBookingModal} 
                className="btn-primary" 
                style={{ padding: '16px 36px', fontSize: '12px' }}
              >
                Book a Court
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 2 — DRINKS MARQUEE (Floating Bridge)
      ════════════════════════════════════════════ */}
      <section className="relative overflow-hidden z-30 pointer-events-none" style={{ background: '#1B4F2A' }}>
        <div className="flex w-max py-5 md:py-6 border-y border-[rgba(255,255,255,0.15)] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.2)]" style={{ animation: 'marquee 110s linear infinite' }}>
          {[...Array(4)].map((_, groupIndex) => (
            <div key={`marquee-group-${groupIndex}`} className="flex items-center">
              {[
                'Dominate The Court', 'Smash It', 'Glass Wall Warriors', 'Rally Kings', 'Court Takeover', 'Play Hard', 'Match Point', 'Full Send', 'Net Threat', 'Wall Rider'
              ].map((word, i) => (
                <div key={`word-${groupIndex}-${i}`} className="flex items-center gap-3 md:gap-4 px-3 md:px-4 whitespace-nowrap">
                  <span className="font-sans text-[20px] md:text-[32px] font-black uppercase tracking-[0.12em] text-[#1B4F2A]">
                    {word}
                  </span>
                  <div className="flex items-center">
                    <img
                      src={i % 2 === 0
                        ? 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779451113/Untitled_design_38_ih58nv.png'
                        : 'https://res.cloudinary.com/dacyy7rkn/image/upload/v1779451120/Untitled_design_37_hoahun.png'
                      }
                      alt=""
                      className="h-14 w-14 md:h-16 md:w-16 object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 3 — HOW IT WORKS (PROCESS)
      ════════════════════════════════════════════ */}
      <section className="process-bg py-20 md:py-28 px-5 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <PadelRepublicCross size={14} />
                <span className="luxury-label">Process</span>
              </div>
              <h2
                className="font-display font-light text-white leading-tight"
                style={{ fontSize: 'clamp(38px, 7vw, 72px)', letterSpacing: '-0.01em' }}
              >
                Ready to Step Inside the Glass?
              </h2>
            </div>
          </div>

          {/* 3-column process cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 items-stretch">
            {/* Card 1: Book Your Court */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white relative overflow-hidden rounded-3xl p-5 md:p-10 flex flex-col justify-between aspect-square w-full group hover:-translate-y-1 hover:shadow-2xl transition-all duration-500 shadow-lg"
            >
              {/* Background Image above white background */}
              <img
                src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779460794/Untitled_design_40_mumpud.png"
                alt=""
                className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
              />
              <div className="relative z-10 flex flex-col justify-between h-full w-full">
                <div className="text-5xl md:text-7xl font-sans font-black text-[#1B4F2A] tracking-tight leading-none select-none">
                  01
                </div>
                <div className="flex flex-col items-start">
                  <h3 className="text-sm sm:text-base md:text-3xl font-bold font-sans text-[#1B4F2A] leading-tight">
                    Book Your Court
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Arrive & Gear Up */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white relative overflow-hidden rounded-3xl p-5 md:p-10 flex flex-col justify-between aspect-square w-full group hover:-translate-y-1 hover:shadow-2xl transition-all duration-500 shadow-lg"
            >
              {/* Background Image above white background */}
              <img
                src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779460794/Untitled_design_41_jnsr1d.png"
                alt=""
                className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
              />
              <div className="relative z-10 flex flex-col justify-between h-full w-full">
                <div className="text-5xl md:text-7xl font-sans font-black text-[#1B4F2A] tracking-tight leading-none select-none">
                  02
                </div>
                <div className="flex flex-col items-start">
                  <h3 className="text-sm sm:text-base md:text-3xl font-bold font-sans text-[#1B4F2A] leading-tight">
                    Arrive & Gear Up
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Play & Connect */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white relative overflow-hidden rounded-3xl col-span-2 md:col-span-1 p-5 md:p-10 flex flex-col justify-between aspect-[2/1] md:aspect-square w-full group hover:-translate-y-1 hover:shadow-2xl transition-all duration-500 shadow-lg"
            >
              {/* Background Image above white background */}
              <img
                src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779460793/Untitled_design_39_bmhwne.png"
                alt=""
                className="absolute pointer-events-none z-0 right-[-3%] bottom-[-3%] w-[80%] h-[105%] object-contain rotate-[-8deg] md:inset-0 md:w-full md:h-full md:object-cover md:rotate-0 md:right-0 md:bottom-0"
              />
              <div className="relative z-10 flex flex-col justify-between h-full w-full">
                <div className="text-5xl md:text-7xl font-sans font-black text-[#1B4F2A] tracking-tight leading-none select-none">
                  03
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-start justify-between md:justify-end gap-3 md:gap-5 w-full">
                  <h3 className="text-sm sm:text-base md:text-3xl font-bold font-sans text-[#1B4F2A] leading-tight">
                    Play & Connect
                  </h3>
                  <button
                    onClick={openBookingModal}
                    className="w-auto md:w-full inline-flex items-center justify-center gap-2 bg-[#1B4F2A] hover:bg-[#143B1F] text-white font-semibold py-3 md:py-4 px-4 md:px-6 rounded-full transition-all duration-300 text-[10px] md:text-xs tracking-wider uppercase shadow-[0_4px_20px_rgba(27,79,42,0.15)] hover:scale-[1.02] cursor-pointer whitespace-nowrap"
                  >
                    Book a Court
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 4 — CLUB CULTURE (CAROUSEL)
      ════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 px-5 md:px-10 lg:px-16 overflow-hidden" style={{ background: '#FAF6F0' }}>
        <div className="max-w-7xl mx-auto">
          {/* Header row with Title and Scroll Controls */}
          <div className="flex items-end justify-between mb-10 md:mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <PadelRepublicCross color="#1B4F2A" size={13} />
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(27,79,42,0.55)',
                    fontWeight: 500,
                  }}
                >
                  Club Culture
                </span>
              </div>
              <h2
                className="font-display font-light text-[#1B4F2A] leading-tight"
                style={{ fontSize: 'clamp(38px, 7vw, 72px)', letterSpacing: '-0.01em' }}
              >
                The Heart of the Republic
              </h2>
            </div>
            {/* Scroll navigation arrows for desktop */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-[#1B4F2A]/20 flex items-center justify-center text-[#1B4F2A] hover:bg-[#1B4F2A] hover:text-white transition-all duration-300 cursor-pointer"
                title="Scroll Left"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full border border-[#1B4F2A]/20 flex items-center justify-center text-[#1B4F2A] hover:bg-[#1B4F2A] hover:text-white transition-all duration-300 cursor-pointer"
                title="Scroll Right"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Carousel container with relative positioning for mobile overlays */}
          <div className="relative">
            {/* Mobile Left Arrow - Floating on top of the left side of the carousel */}
            <button
              onClick={() => scroll('left')}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg active:scale-95 md:hidden border border-black/5 cursor-pointer"
              title="Scroll Left"
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>

            {/* Mobile Right Arrow - Floating on top of the right side of the carousel */}
            <button
              onClick={() => scroll('right')}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg active:scale-95 md:hidden border border-black/5 cursor-pointer"
              title="Scroll Right"
            >
              <ChevronRight size={20} strokeWidth={2.5} />
            </button>

            {/* Horizontally scrollable video carousel */}
            <div
              ref={scrollContainerRef}
              className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar scroll-smooth pb-4 -mx-5 md:-mx-10 lg:-mx-16 px-[calc((100vw-270px)/2)] md:px-10 lg:px-16 snap-x snap-mandatory md:snap-none"
            >
              {clubCultureVideos.map((video) => (
                <div key={video.video_id} className="flex-shrink-0 snap-center">
                  <ClubCultureCard 
                    video={video} 
                    isMuted={selectedVideo ? true : (unmutedVideoId !== video.video_id)}
                    onMuteChange={(muted) => setUnmutedVideoId(muted ? null : video.video_id)}
                    onClick={() => {
                      setSelectedVideo(video.video_url);
                      setUnmutedVideoId(null);
                    }} 
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 4.5 — MERCH PREVIEW
      ════════════════════════════════════════════ */}
      <section className="relative py-20 md:py-28 px-5 md:px-10 lg:px-16 text-white overflow-hidden">
        {/* Background Images — responsive */}
        {/* Mobile background */}
        <img
          src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779461441/compressed_image_24_ecupxa.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center block md:hidden pointer-events-none"
        />
        {/* Desktop background */}
        <img
          src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779460132/compressed_image_23_nisuzm.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center hidden md:block pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Left Column: Text & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col items-start text-left"
            >
              <div className="flex items-center gap-2 mb-4">
                <PadelRepublicCross size={10} color="#FFFFFF" />
                <span className="luxury-label" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>
                  The Merchandise
                </span>
              </div>
              <h2
                className="font-display font-light text-white leading-tight mb-6"
                style={{ fontSize: 'clamp(36px, 5vw, 60px)', letterSpacing: '-0.015em' }}
              >
                Wear the Republic.
              </h2>
              <p className="font-sans text-white/70 text-sm md:text-base max-w-md font-light leading-relaxed mb-8">
                Elevate your style on and off the court. Explore our curated selection of premium club apparel, custom caps, tournament-grade rackets, and essential accessories.
              </p>
              <Link
                to="/merch"
                className="btn-primary inline-flex items-center gap-2.5 group/btn"
              >
                <span>View All Merch</span>
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            {/* Right Column: Merch Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative w-full aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl group cursor-pointer"
            >
              <img
                src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779469141/669828783_17883069018522028_200432398573408861_n_rpqjr6.jpg"
                alt="Padel Republic Exclusive Merch"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 5 — FILLER BANNER IMAGE (EDGE-TO-EDGE)
      ════════════════════════════════════════════ */}
      <section className="w-full overflow-hidden leading-[0]">
        <img
          src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779462794/compressed_image_25_amta4y.jpg"
          alt="Brand Banner"
          className="w-full aspect-[3/4] object-cover object-center md:aspect-auto md:h-auto md:block"
        />
      </section>

      {/* ════════════════════════════════════════════
          SECTION 6 — PERFORMANCE ACADEMY (BENEFITS GRID)
      ════════════════════════════════════════════ */}
      <section
        className="py-20 md:py-28 px-5 md:px-10 lg:px-16"
        style={{ background: '#FAF6F0' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <PadelRepublicCross color="#1B4F2A" size={13} />
              <span
                style={{
                  fontFamily: 'Inter',
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(27,79,42,0.55)',
                  fontWeight: 500,
                }}
              >
                Performance
              </span>
            </div>
            <h2
              className="font-display font-light text-[#1B4F2A] leading-tight"
              style={{ fontSize: 'clamp(38px, 7vw, 72px)', letterSpacing: '-0.01em' }}
            >
              Engineered for Progress
            </h2>
          </div>

          {/* Staggered Grid Container */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {/* Card 1: Match-standard courts */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-2 md:col-span-1 w-full aspect-[2/1] md:aspect-auto md:h-[260px] lg:h-[320px] rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg"
            >
              {/* Background Court Image */}
              <img
                src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779464364/compressed_image_26_bqfpzz.jpg"
                alt="Match-standard courts"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 pointer-events-none"
              />
              {/* Overlay with dark gradient at bottom for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
              
              {/* Content */}
              <div className="absolute inset-0 z-20 p-4 sm:p-6 md:p-5 lg:p-8 flex flex-col justify-between">
                {/* Top Left Icon Badge */}
                <div>
                  <div className="w-8 h-8 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-lg md:rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                    <Shield className="w-4 h-4 md:w-4 md:h-4 lg:w-5 lg:h-5" />
                  </div>
                </div>
                {/* Bottom Left Text */}
                <div className="text-white">
                  <h3 className="font-display font-semibold text-sm sm:text-2xl md:text-xl lg:text-3xl leading-tight">
                    Match-standard courts
                  </h3>
                  <p className="font-sans text-white/80 text-[9px] sm:text-xs md:text-xs lg:text-sm mt-1 sm:mt-2 max-w-lg leading-tight md:leading-relaxed">
                    You train on the same surfaces you compete on. No adjustments, no excuses on match day.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 2: 4:1 Coach-to-player */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="col-span-1 w-full aspect-square md:aspect-auto md:h-[260px] lg:h-[320px] rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg"
            >
              {/* Background Image */}
              <img
                src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779466627/565cefce-a29f-4678-9d9e-9de8719304fa.png"
                alt="Coach-to-player 4:1"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 pointer-events-none"
              />
              {/* Overlay with dark gradient at bottom for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
              
              {/* Content */}
              <div className="absolute inset-0 z-20 p-3 sm:p-6 md:p-5 lg:p-8 flex flex-col justify-between items-center text-center text-white">
                {/* Top Center Icon Badge */}
                <div className="w-8 h-8 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-lg md:rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                  <Users className="w-4 h-4 md:w-4 md:h-4 lg:w-5 lg:h-5" />
                </div>
                
                {/* Middle Large Text */}
                <div className="my-auto flex flex-col items-center">
                  <span className="font-display font-black text-3xl sm:text-5xl md:text-5xl lg:text-7xl tracking-tight leading-none text-white">
                    4:1
                  </span>
                </div>
                
                {/* Bottom Text */}
                <div>
                  <h4 className="font-display font-bold text-[9px] md:text-[10px] lg:text-xs uppercase tracking-wider text-white">
                    Coach-to-player
                  </h4>
                  <p className="font-sans text-white/70 text-[8px] sm:text-xs md:text-xs lg:text-sm mt-0.5 md:mt-1 leading-tight md:leading-relaxed">
                    Every session to ensure focused training
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Performance Training */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="col-span-1 w-full aspect-square md:aspect-auto md:h-[260px] lg:h-[320px] rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg"
            >
              {/* Background Player Image */}
              <img
                src="/images/player_hustle.png"
                alt="Performance Training"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 pointer-events-none"
              />
              {/* Overlay with dark gradient at bottom for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
              
              {/* Content */}
              <div className="absolute inset-0 z-20 p-3 sm:p-6 md:p-5 lg:p-8 flex flex-col justify-between text-white">
                {/* Top Left Icon Badge */}
                <div>
                  <div className="w-8 h-8 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-lg md:rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                    <Zap className="w-4 h-4 md:w-4 md:h-4 lg:w-5 lg:h-5" />
                  </div>
                </div>
                {/* Bottom Left Text */}
                <div>
                  <h3 className="font-display font-semibold text-xs sm:text-xl md:text-xl lg:text-3xl leading-tight">
                    Performance Training
                  </h3>
                  <p className="font-sans text-white/70 text-[8px] sm:text-xs md:text-xs lg:text-sm mt-1 md:mt-2 leading-tight md:leading-relaxed">
                    On-court movement, footwork, and conditioning built into sessions
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 6.5 — LOCATION
      ════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-20 md:py-28 px-5 md:px-10 lg:px-16 text-white" style={{ background: '#1B4F2A' }}>
        {/* Background Images — responsive with slight zoom, no overlays */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          {/* Desktop Image */}
          <img
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779460132/compressed_image_23_nisuzm.jpg"
            alt="Find Us background"
            className="hidden md:block w-full h-full object-cover"
            style={{ objectPosition: 'center 40%', transform: 'scale(1.08)' }}
          />
          {/* Mobile Image */}
          <img
            src="https://res.cloudinary.com/dacyy7rkn/image/upload/v1779461441/compressed_image_24_ecupxa.jpg"
            alt="Find Us background"
            className="block md:hidden w-full h-full object-cover"
            style={{ objectPosition: 'center 40%', transform: 'scale(1.08)' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Column: Map Preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-full lg:col-span-7 aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative"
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

            {/* Right Column: Address & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col items-start text-left lg:col-span-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <PadelRepublicCross size={10} color="#FFFFFF" />
                <span className="luxury-label" style={{ fontSize: '10px', letterSpacing: '0.3em' }}>
                  Find Us
                </span>
              </div>
              
              <h2
                className="font-display font-light text-white leading-tight mb-6"
                style={{ fontSize: 'clamp(36px, 5vw, 56px)', letterSpacing: '-0.015em' }}
              >
                Visit the Republic.
              </h2>
              
              <div className="flex gap-4 items-start mb-8 text-white/80">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-white" />
                <div>
                  <p className="font-sans text-sm md:text-base font-light leading-relaxed">
                    Lane Ring Road, behind Zakir Tikka Service, Extension Phase 5 D.H.A, Lahore.
                  </p>
                  <p className="font-sans text-xs text-white/40 mt-1 uppercase tracking-wider">
                    Lahore, Pakistan
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 w-full">
                <a
                  href="https://maps.app.goo.gl/pKc5cz7UvndbWfi2A?g_st=aw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <span>Open in Google Maps</span>
                </a>
                
                <button
                  onClick={handleShareLocation}
                  className="btn-luxury inline-flex items-center gap-2"
                >
                  {shareCopied ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Share Location</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {selectedVideo && (
        <div 
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-[340px] md:max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden bg-black border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300 border border-white/10 cursor-pointer shadow-md hover:scale-105"
            >
              <X size={20} />
            </button>
            
            <ModalVideo src={selectedVideo} />
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
}
