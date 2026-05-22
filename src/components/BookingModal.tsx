import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, ChevronUp, Plus, Minus, Check, Copy, Share2 } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface BookingFormData {
  booking_date: string;
  duration_minutes: 60 | 90 | 120;
  start_time: string;
  court_id: string;
  is_public_match: boolean;
  target_skill_level: number | null;
  is_split_billing: boolean;
  split_emails: string[];
  racket_rentals: number;
  ball_purchases: number;
  video_recording: boolean;
}

export const BookingModal: React.FC = () => {
  const { isBookingOpen, closeBookingModal } = useBooking();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [socialExpanded, setSocialExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Calculate horizontal dates (Next 7 days starting today)
  const todayStr = new Date().toISOString().split('T')[0];
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      isoString: d.toISOString().split('T')[0],
      dayOfWeek: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayOfMonth: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' })
    };
  });

  const [formData, setFormData] = useState<BookingFormData>({
    booking_date: dates[0]?.isoString || todayStr,
    duration_minutes: 60,
    start_time: '17:00',
    court_id: 'court_01',
    is_public_match: false,
    target_skill_level: null,
    is_split_billing: false,
    split_emails: ['', '', ''],
    racket_rentals: 0,
    ball_purchases: 0,
    video_recording: false
  });

  const courtOptions = [
    { id: 'court_01', name: 'Court 1', type: 'Panoramic Pro', desc: 'Premium glass walls', price: 'Rs. 4,000/hr' },
    { id: 'court_02', name: 'Court 2', type: 'Indoor Dome', desc: 'Climate controlled', price: 'Rs. 4,500/hr' },
    { id: 'court_03', name: 'Court 3', type: 'Single Arena', desc: '1v1 practice court', price: 'Rs. 3,000/hr' }
  ];

  const timeSlots = [
    '08:00', '09:30', '11:00', '12:30', '14:00', '15:30', '17:00', '18:30', '20:00', '21:30'
  ];

  const durationOptions: { label: string; value: 60 | 90 | 120 }[] = [
    { label: '60 Min', value: 60 },
    { label: '90 Min', value: 90 },
    { label: '120 Min', value: 120 }
  ];

  const skillLevels = Array.from({ length: 13 }, (_, i) => 1.0 + i * 0.5); // 1.0 to 7.0

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isBookingOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      // Reset state when closed
      setTimeout(() => {
        setIsSubmitted(false);
        setSocialExpanded(false);
        setCopied(false);
      }, 300);
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isBookingOpen]);

  const handleEmailChange = (index: number, value: string) => {
    setFormData(prev => {
      const newEmails = [...prev.split_emails];
      newEmails[index] = value;
      return { ...prev, split_emails: newEmails };
    });
  };

  const getOutputJSON = () => {
    return {
      booking_date: formData.booking_date,
      duration_minutes: formData.duration_minutes,
      start_time: formData.start_time,
      court_id: formData.court_id,
      is_public_match: formData.is_public_match,
      target_skill_level: formData.is_public_match ? (formData.target_skill_level ?? 4.0) : null,
      is_split_billing: formData.is_split_billing,
      split_emails: formData.is_split_billing ? formData.split_emails.filter(e => e.trim() !== '') : [],
      racket_rentals: formData.racket_rentals,
      ball_purchases: formData.ball_purchases,
      video_recording: formData.video_recording
    };
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(getOutputJSON(), null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalPayload = getOutputJSON();
    
    // Log to console for user/developer inspection
    console.log('Generated Booking Output State:', finalPayload);

    // Show success screen
    setIsSubmitted(true);
  };

  const handleWhatsAppShare = () => {
    const payload = getOutputJSON();
    const courtName = courtOptions.find(c => c.id === payload.court_id)?.name || payload.court_id;
    const matchType = payload.is_public_match ? `Public Match (Level ${payload.target_skill_level})` : 'Private Match';
    const splitText = payload.is_split_billing ? `Split Bill (${payload.split_emails.length + 1} players)` : 'Single Payment';
    
    const message = `Hello Padel Republic Court Booking ✦ I'd like to book a Padel Court!

Court: ${courtName}
Date: ${payload.booking_date}
Time: ${payload.start_time} (${payload.duration_minutes} Mins)
Match Details: ${matchType} (${splitText})
Add-ons:
- Racket Rentals: ${payload.racket_rentals}
- Ball Cans: ${payload.ball_purchases}
- Video Recording: ${payload.video_recording ? 'Yes' : 'No'}

Looking forward to our match!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '923000000000'; // Target booking number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isBookingOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeBookingModal}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.95 }}
          data-lenis-prevent
          className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#1B4F2A] border border-white/20 rounded-t-[24px] sm:rounded-[24px] shadow-2xl flex flex-col sm:mt-0 mt-auto"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          {/* Close button */}
          <button 
            onClick={closeBookingModal}
            className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors z-10"
          >
            <X size={20} />
          </button>

          <div className="p-6">
            <h2 className="font-display text-2xl text-white mb-6 text-center tracking-wide font-light">
              {isSubmitted ? 'Booking Requested' : 'Book a Court'}
            </h2>

            {isSubmitted ? (
              // Success and JSON output display screen
              <div className="space-y-6">
                <div className="text-center py-4">
                  <div className="text-white text-5xl mb-3">✦</div>
                  <p className="text-white/90 text-sm tracking-wide">
                    Your court booking is ready to send.
                  </p>
                  <p className="text-white/60 text-xs mt-1">
                    Below is the structured output state generated for your booking:
                  </p>
                </div>

                <div className="bg-black/30 border border-white/10 rounded-xl p-4 relative">
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      onClick={handleCopyJSON}
                      className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg transition-colors flex items-center gap-1.5 text-[11px]"
                      title="Copy JSON"
                    >
                      {copied ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <span className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-3">Output state JSON</span>
                  <pre className="text-left overflow-x-auto text-[11px] font-mono text-white/90 max-h-56 scrollbar-thin">
                    <code>{JSON.stringify(getOutputJSON(), null, 2)}</code>
                  </pre>
                </div>

                <div className="flex flex-col gap-2">
                  <button 
                    onClick={handleWhatsAppShare}
                    className="w-full py-3.5 bg-white text-[#1B4F2A] rounded-full font-medium tracking-wide uppercase text-xs hover:bg-[#F8F8F8] transition-colors flex items-center justify-center gap-2"
                  >
                    <Share2 size={14} /> Send via WhatsApp
                  </button>
                  
                  <button 
                    onClick={closeBookingModal}
                    className="w-full py-3.5 bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 rounded-full font-medium tracking-wide uppercase text-xs transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              // Interactive Revamped Form
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. Core Selection: Date Cards */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/60 mb-2.5 font-medium">Select Date</label>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
                    {dates.map((date) => {
                      const isSelected = formData.booking_date === date.isoString;
                      return (
                        <button
                          key={date.isoString}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, booking_date: date.isoString }))}
                          className={`flex flex-col items-center min-w-[58px] p-2.5 rounded-[12px] border transition-all ${
                            isSelected 
                              ? 'bg-white text-[#1B4F2A] border-white shadow-md scale-95' 
                              : 'bg-white/5 text-white/70 border-white/10 hover:border-white/20'
                          }`}
                        >
                          <span className="text-[9px] uppercase tracking-wider font-semibold">{date.dayOfWeek}</span>
                          <span className="text-base font-display font-medium my-0.5">{date.dayOfMonth}</span>
                          <span className="text-[8px] uppercase tracking-wider font-light opacity-80">{date.month}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 1. Core Selection: Duration selection */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/60 mb-2.5 font-medium">Match Duration</label>
                  <div className="grid grid-cols-3 gap-2">
                    {durationOptions.map((opt) => {
                      const isSelected = formData.duration_minutes === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, duration_minutes: opt.value }))}
                          className={`py-2.5 rounded-[10px] text-xs font-semibold border tracking-wide uppercase transition-all ${
                            isSelected 
                              ? 'bg-white text-[#1B4F2A] border-white shadow-md' 
                              : 'bg-white/5 text-white/70 border-white/10 hover:border-white/20'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 1. Core Selection: Court Cards */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/60 mb-2.5 font-medium">Choose Court</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {courtOptions.map((court) => {
                      const isSelected = formData.court_id === court.id;
                      return (
                        <button
                          key={court.id}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, court_id: court.id }))}
                          className={`flex flex-col text-left p-3 rounded-[12px] border transition-all ${
                            isSelected 
                              ? 'bg-white text-[#1B4F2A] border-white shadow-md' 
                              : 'bg-white/5 text-white border-white/10 hover:border-white/20'
                          }`}
                        >
                          <span className={`font-display text-[13px] font-semibold ${isSelected ? 'text-[#1B4F2A]' : 'text-white'}`}>
                            {court.name}
                          </span>
                          <span className={`text-[9px] mt-0.5 font-light ${isSelected ? 'text-[#1B4F2A]/75' : 'text-white/60'}`}>
                            {court.desc}
                          </span>
                          <span className={`text-[10px] mt-2 font-mono font-medium ${isSelected ? 'text-[#1B4F2A]' : 'text-white/80'}`}>
                            {court.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 1. Core Selection: Time Slot Grid */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/60 mb-2.5 font-medium">Select Start Time (24H)</label>
                  <div className="grid grid-cols-5 gap-2">
                    {timeSlots.map((slot) => {
                      const isSelected = formData.start_time === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, start_time: slot }))}
                          className={`py-2 rounded-[8px] text-[11px] font-mono text-center border transition-all ${
                            isSelected 
                              ? 'bg-white text-[#1B4F2A] border-white font-semibold' 
                              : 'bg-white/5 text-white/70 border-white/10 hover:border-white/20'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Social & Split-Bill Options (Collapsible Accordion) */}
                <div className="border border-white/10 rounded-xl overflow-hidden bg-white/5">
                  <button
                    type="button"
                    onClick={() => setSocialExpanded(!socialExpanded)}
                    className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/5 transition-colors text-left"
                  >
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-white/85">Social & Split-Bill Options</span>
                    {socialExpanded ? <ChevronUp size={14} className="text-white/60" /> : <ChevronDown size={14} className="text-white/60" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {socialExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-white/10 px-4 py-4 space-y-4"
                      >
                        {/* Toggle public match */}
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="block text-xs font-semibold text-white">Open Match</span>
                            <span className="block text-[9px] text-white/50">Allow other community players to join</span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={formData.is_public_match}
                              onChange={(e) => setFormData(prev => ({ 
                                ...prev, 
                                is_public_match: e.target.checked,
                                target_skill_level: e.target.checked ? (prev.target_skill_level ?? 4.0) : null 
                              }))}
                              className="sr-only peer"
                            />
                            <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white/60 peer-checked:after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                          </label>
                        </div>

                        {/* Skill Level selection (conditional) */}
                        {formData.is_public_match && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-1.5 pl-2 border-l border-white/15"
                          >
                            <label className="block text-[9px] uppercase tracking-widest text-white/50">Target Skill Level</label>
                            <select
                              value={formData.target_skill_level ?? 4.0}
                              onChange={(e) => setFormData(prev => ({ ...prev, target_skill_level: parseFloat(e.target.value) }))}
                              className="w-full bg-[#1B4F2A] border border-white/20 rounded-[8px] px-3 py-2 text-xs text-white focus:outline-none focus:border-white/40"
                            >
                              {skillLevels.map(lvl => (
                                <option key={lvl} value={lvl}>{lvl.toFixed(1)} {lvl <= 2.0 ? '(Beginner)' : lvl <= 4.5 ? '(Intermediate)' : '(Advanced)'}</option>
                              ))}
                            </select>
                          </motion.div>
                        )}

                        {/* Toggle split bill */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-3">
                          <div>
                            <span className="block text-xs font-semibold text-white">Split Billing</span>
                            <span className="block text-[9px] text-white/50">Divide cost equally among players</span>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={formData.is_split_billing}
                              onChange={(e) => setFormData(prev => ({ ...prev, is_split_billing: e.target.checked }))}
                              className="sr-only peer"
                            />
                            <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white/60 peer-checked:after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                          </label>
                        </div>

                        {/* Friend emails (conditional) */}
                        {formData.is_split_billing && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-2 pl-2 border-l border-white/15 pt-1"
                          >
                            <span className="block text-[9px] uppercase tracking-widest text-white/50 mb-1">Friend Emails (Up to 3)</span>
                            {formData.split_emails.map((email, idx) => (
                              <input 
                                key={idx}
                                type="email"
                                value={email}
                                onChange={(e) => handleEmailChange(idx, e.target.value)}
                                placeholder={`Friend ${idx + 2} email`}
                                className="w-full bg-white/5 border border-white/15 rounded-[8px] px-3 py-2 text-xs text-white focus:outline-none focus:border-white/30"
                              />
                            ))}
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 3. Add-on Options (Upsells) */}
                <div className="space-y-3.5 border-t border-white/10 pt-4">
                  <span className="block text-[10px] uppercase tracking-widest text-white/60 font-medium">Add-ons & Equipment</span>
                  
                  {/* Racket rentals */}
                  <div className="flex items-center justify-between py-1">
                    <div>
                      <span className="block text-xs font-semibold text-white">Racket Rentals</span>
                      <span className="block text-[9px] text-white/50">Rs. 300 per racket (Max 4)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={formData.racket_rentals <= 0}
                        onClick={() => setFormData(prev => ({ ...prev, racket_rentals: prev.racket_rentals - 1 }))}
                        className="w-7 h-7 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/5 disabled:opacity-30 transition-all"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-5 text-center text-xs font-mono font-bold text-white">{formData.racket_rentals}</span>
                      <button
                        type="button"
                        disabled={formData.racket_rentals >= 4}
                        onClick={() => setFormData(prev => ({ ...prev, racket_rentals: prev.racket_rentals + 1 }))}
                        className="w-7 h-7 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/5 disabled:opacity-30 transition-all"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Ball purchases */}
                  <div className="flex items-center justify-between py-1 border-t border-white/5 pt-3">
                    <div>
                      <span className="block text-xs font-semibold text-white">Fresh Ball Cans</span>
                      <span className="block text-[9px] text-white/50">Purchase fresh can of 3 balls (Rs. 800/can)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={formData.ball_purchases <= 0}
                        onClick={() => setFormData(prev => ({ ...prev, ball_purchases: prev.ball_purchases - 1 }))}
                        className="w-7 h-7 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/5 disabled:opacity-30 transition-all"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-5 text-center text-xs font-mono font-bold text-white">{formData.ball_purchases}</span>
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, ball_purchases: prev.ball_purchases + 1 }))}
                        className="w-7 h-7 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/5 transition-all"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Video recording */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-3 py-1">
                    <div>
                      <span className="block text-xs font-semibold text-white">Video Recording</span>
                      <span className="block text-[9px] text-white/50">Automated camera footage of your match</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={formData.video_recording}
                        onChange={(e) => setFormData(prev => ({ ...prev, video_recording: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white/60 peer-checked:after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                    </label>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full mt-4 py-3.5 bg-white text-[#1B4F2A] hover:bg-[#F8F8F8] rounded-full font-semibold tracking-wide uppercase text-xs transition-colors shadow-md"
                >
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
