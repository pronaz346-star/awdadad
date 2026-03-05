/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X, 
  MessageSquare, 
  Send, 
  ChevronDown,
  Users,
  Clock,
  Zap,
  Ticket,
  Instagram,
  Phone
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { EVENT_DETAILS, SPEAKERS, SCHEDULE } from './constants';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Speakers', href: '#speakers' },
    { name: 'Schedule', href: '#schedule' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-event-dark/80 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img 
            src="https://i.postimg.cc/MZgBkSms/CAU-Tech-Summit-26-5.png" 
            alt="CAU Tech Summit 26 Logo" 
            className="h-10 w-auto"
            referrerPolicy="no-referrer"
          />
          <div className="h-8 w-[1px] bg-white/20" />
          <img 
            src="https://i.postimg.cc/MpDjNjTw/CAU-Logo-Base-Negative.png" 
            alt="Central Asian University Logo" 
            className="h-8 w-auto"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-white/50 hover:text-event-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#rsvp"
            className="px-6 py-2 bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-event-accent hover:text-white hover:border-event-accent transition-all"
          >
            Book a Seat
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-event-dark border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#rsvp"
              onClick={() => setIsMenuOpen(false)}
              className="w-full py-3 bg-event-accent text-white text-center font-bold rounded-xl uppercase tracking-widest text-xs"
            >
              Book a Seat
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-event-dark via-event-dark/90 md:via-event-dark/80 to-transparent z-10" />
        <img 
          src="https://i.postimg.cc/x8HHqxPd/hero-2.png" 
          alt="CAU Tech Summit 26" 
          className="absolute inset-0 w-full h-full object-cover object-center md:object-right"
          referrerPolicy="no-referrer"
        />
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-event-accent/20 rounded-full blur-[120px] animate-pulse z-20" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-event-primary/30 rounded-full blur-[100px] animate-pulse delay-700 z-20" />
      </div>

      <div className="relative z-30 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-[10px] font-bold tracking-[0.2em] uppercase mb-8 border-event-accent/30 text-event-accent">
            Central Asian University Presents
          </span>
          
          <h1 className="text-5xl md:text-[7vw] font-display font-bold leading-[0.9] tracking-tighter mb-8">
            <span className="bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent">CAU TECH SUMMIT </span>
            <span className="text-[#9103AA]">26</span>
          </h1>

          <div className="space-y-6 mb-12">
            <p className="text-xl md:text-5xl font-display font-bold leading-tight text-white">
              {EVENT_DETAILS.tagline.split('.').map((part, i) => (
                <span key={i} className={cn("block", i === 1 && "text-white/60")}>
                  {part}{i < 2 && part.trim() ? '.' : ''}
                </span>
              ))}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-6 sm:gap-8">
            <a 
              href="#rsvp"
              className="group px-10 py-5 bg-event-accent text-white font-bold rounded-xl flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(217,70,239,0.6)] hover:scale-105 transition-all duration-300"
            >
              BOOK A SEAT
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="flex flex-col gap-2 border-l border-white/10 pl-8">
              <div className="flex items-center gap-3 text-lg font-bold text-white">
                <Calendar className="w-5 h-5 text-event-accent" />
                {EVENT_DETAILS.date}
              </div>
              <div className="flex items-center gap-3 text-sm font-medium text-white/50">
                <MapPin className="w-5 h-5 text-event-accent" />
                {EVENT_DETAILS.location}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-10 animate-bounce z-30"
      >
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
          Scroll to explore
          <ChevronDown className="w-4 h-4" />
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-event-accent/50 to-transparent" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.5fr] gap-20 items-center">
        <div className="space-y-8">
          <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-none">
            REAL <br />
            <span className="italic font-serif font-light text-event-accent">Technologies</span>
          </h2>
          <div className="w-20 h-1 bg-event-accent" />
        </div>
        <div className="space-y-6">
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-white/80">
            {EVENT_DETAILS.description}
          </p>
          <div className="grid grid-cols-2 gap-8 pt-10">
            <div>
              <div className="text-4xl font-display font-bold text-event-accent">16+</div>
              <div className="text-sm uppercase tracking-widest text-white/40 font-bold">Expert Speakers</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-event-accent">10+</div>
              <div className="text-sm uppercase tracking-widest text-white/40 font-bold">Keynote Sessions</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-event-accent">4</div>
              <div className="text-sm uppercase tracking-widest text-white/40 font-bold">Thematic Tracks</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-event-accent">1K+</div>
              <div className="text-sm uppercase tracking-widest text-white/40 font-bold">Attendees</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SpeakerCard = ({ speaker }: { speaker: typeof SPEAKERS[0] }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-event-dark border border-white/5"
  >
    <img 
      src={speaker.image} 
      alt={speaker.name}
      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-500"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-event-dark via-transparent to-transparent" />
    <div className="absolute bottom-0 left-0 w-full p-6">
      <div className="text-[10px] font-bold text-event-accent uppercase tracking-widest mb-1 line-clamp-1">
        {speaker.role}
      </div>
      <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 line-clamp-1">
        {speaker.company}
      </div>
      <h3 className="text-2xl font-display font-bold">{speaker.name}</h3>
      <p className="text-sm text-white/60 mt-2 line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {speaker.bio}
      </p>
    </div>
  </motion.div>
);

const Speakers = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="speakers" className="py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <h2 className="text-6xl md:text-8xl font-display font-bold tracking-tighter">
            THE <br />
            <span className="text-stroke">EXPERTS</span>
          </h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-event-accent hover:border-event-accent transition-all"
            >
              <ChevronDown className="w-5 h-5 rotate-90" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-event-accent hover:border-event-accent transition-all"
            >
              <ChevronDown className="w-5 h-5 -rotate-90" />
            </button>
          </div>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-10 -mx-6 px-6"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {SPEAKERS.map(speaker => (
            <div key={speaker.id} className="flex-shrink-0 w-[280px] md:w-[350px] snap-start">
              <SpeakerCard speaker={speaker} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Schedule = () => {
  // Group schedule items by session ID prefix (s1, s2, s3, s4)
  const sessions = [
    { title: "Session 1: AI Systems in the Real World", items: SCHEDULE.filter(item => item.id.startsWith('s1')) },
    { title: "Session 2: AI, Global Collaboration and Ecosystem Development", items: SCHEDULE.filter(item => item.id.startsWith('s2')) },
    { title: "Session 3: Enterprise AI, Investment and Finance", items: SCHEDULE.filter(item => item.id.startsWith('s3')) },
    { title: "Session 4: The Intelligence Shift: A New Architecture of the AI World", items: SCHEDULE.filter(item => item.id.startsWith('s4')) },
  ];

  return (
    <section id="schedule" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-event-accent/5 rounded-full blur-[100px]" />
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-5xl font-display font-bold mb-16 text-center">SUMMIT AGENDA</h2>
        
        <div className="space-y-16">
          {sessions.map((session, sIdx) => (
            <div key={sIdx} className="space-y-6">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-grow bg-white/10" />
                <h3 className="text-event-accent font-display font-bold text-sm md:text-lg uppercase tracking-widest text-center">
                  {session.title}
                </h3>
                <div className="h-px flex-grow bg-white/10" />
              </div>

              <div className="space-y-1">
                {session.items.map((item) => {
                  const speaker = SPEAKERS.find(s => s.id === item.speakerId);
                  return (
                    <div 
                      key={item.id}
                      className="group flex flex-col md:flex-row gap-6 p-8 border-b border-white/5 hover:bg-white/5 transition-colors rounded-2xl"
                    >
                      <div className="md:w-32 flex-shrink-0">
                        <div className="text-event-accent font-mono text-sm font-bold">{item.time}</div>
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-event-accent transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-white/40 font-light">{item.description}</p>
                      </div>
                      <div className="md:w-48 flex-shrink-0 flex items-center gap-3">
                        {speaker && (
                          <>
                            <img 
                              src={speaker.icon || speaker.image} 
                              className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all border border-white/10"
                              referrerPolicy="no-referrer"
                            />
                            <div className="text-xs">
                              <div className="font-bold">{speaker.name}</div>
                              <div className="text-white/40">{speaker.company}</div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const RSVP = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Check if Google Sheets specifically failed
        if (data.debug?.googleSheets && data.debug.googleSheets.startsWith('Error')) {
          setError(`Registration saved locally, but Google Sheets failed: ${data.debug.googleSheets}`);
          // We still consider it "submitted" but with a warning
          setSubmitted(true);
        } else if (data.debug?.googleSheets && data.debug.googleSheets.startsWith('Missing')) {
          setError(`Registration saved locally, but Google Sheets is not configured: ${data.debug.googleSheets}`);
          setSubmitted(true);
        } else {
          setSubmitted(true);
        }

        // Meta Pixel Tracking
        if (typeof window !== 'undefined' && (window as any).fbq) {
          (window as any).fbq('track', 'Lead', {
            content_name: 'RSVP Submission',
            content_category: 'Event Registration'
          });
        }
      } else {
        setError(data.message || 'Failed to submit RSVP. Please try again.');
      }
    } catch (err: any) {
      console.error('RSVP Submission Error:', err);
      setError(`Connection error: ${err.message || 'Unknown error'}. Please check your internet and try again.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-event-primary/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
        <div>
          <h2 className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8">
            JOIN THE <br />
            <span className="italic font-serif font-light text-event-accent">Summit</span>
          </h2>
          <p className="text-xl font-medium mb-10 text-white/70">
            Registration is open. Secure your place at the forefront of Central Asian tech innovation.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full border border-event-accent/30 flex items-center justify-center group-hover:bg-event-accent/20 transition-colors">
                <Zap className="w-5 h-5 text-event-accent" />
              </div>
              <div>
                <div className="font-bold">Summit Pass</div>
                <div className="text-sm text-white/40">Full access to all sessions and networking.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass p-10 rounded-3xl border-event-accent/20 shadow-[0_0_50px_rgba(217,70,239,0.1)]">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <div className="w-20 h-20 bg-event-accent/20 text-event-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 fill-current" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-4">SUCCESS!</h3>
              <p className="text-white/60 mb-6">Your registration request has been received. We will contact you shortly with further details.</p>
              
              {error && (
                <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-yellow-500 text-xs text-left">
                  <span className="font-bold block mb-1">⚠️ Configuration Note:</span>
                  {error}
                </div>
              )}
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-sm font-medium">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">First Name</label>
                  <input 
                    required 
                    type="text" 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-event-accent outline-none transition-all text-white" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Last Name</label>
                  <input 
                    required 
                    type="text" 
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-event-accent outline-none transition-all text-white" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email Address</label>
                <input 
                  required 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-event-accent outline-none transition-all text-white" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Phone Number</label>
                <input 
                  required 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-event-accent outline-none transition-all text-white" 
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-event-accent text-white font-bold rounded-xl hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'PROCESSING...' : 'BOOK A SEAT'}
              </button>
              <p className="text-[10px] text-center text-white/20 uppercase tracking-widest font-bold">
                Powered by Central Asian University
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hi! I'm the CAU Tech Summit assistant. Ask me anything about the speakers, agenda, or sessions!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: `You are the official AI assistant for the "CAU Tech Summit '26" conference. 
          Use the following details to answer user questions:
          - Title: ${EVENT_DETAILS.title}
          - Tagline: ${EVENT_DETAILS.tagline}
          - Date: ${EVENT_DETAILS.date}
          - Location: ${EVENT_DETAILS.location}
          - Description: ${EVENT_DETAILS.description}
          - Speakers: ${SPEAKERS.map(s => `${s.name} (${s.role} at ${s.company})`).join(', ')}
          - Schedule: ${SCHEDULE.map(item => `${item.time}: ${item.title}`).join(', ')}
          
          Keep your answers concise, professional, and exciting. If you don't know something, say you'll check with the human organizers.`
        }
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'ai', text: "I'm having a bit of trouble connecting. Please try again later!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] h-[500px] glass rounded-3xl flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest">Event Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex",
                  msg.role === 'user' ? "justify-end" : "justify-start"
                )}>
                  <div className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm",
                    msg.role === 'user' ? "bg-event-accent text-black rounded-tr-none" : "bg-white/10 text-white rounded-tl-none"
                  )}>
                    <Markdown>{msg.text}</Markdown>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none text-white/50 text-xs">
                    Assistant is thinking...
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/10 bg-white/5">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask a question..."
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-event-accent transition-colors pr-10"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-event-accent hover:scale-110 transition-transform"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-event-accent text-black rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all"
      >
        {isOpen ? <X /> : <MessageSquare />}
      </button>
    </div>
  );
};

const Footer = () => (
  <footer className="py-20 px-6 border-t border-white/10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <img 
            src="https://i.postimg.cc/MZgBkSms/CAU-Tech-Summit-26-5.png" 
            alt="CAU Tech Summit 26 Logo" 
            className="h-12 w-auto"
            referrerPolicy="no-referrer"
          />
          <div className="h-10 w-[1px] bg-white/20" />
          <img 
            src="https://i.postimg.cc/MpDjNjTw/CAU-Logo-Base-Negative.png" 
            alt="Central Asian University Logo" 
            className="h-10 w-auto"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <Phone className="w-4 h-4" />
          <a href="tel:+998954304004" className="hover:text-white transition-colors">+998 95 430 40 04</a>
        </div>
      </div>
      
      <div className="flex gap-8 text-sm text-white/40">
        <a 
          href="https://www.instagram.com/cau.events?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-white transition-colors"
        >
          <Instagram className="w-4 h-4" />
          Instagram
        </a>
        <a 
          href="https://t.me/causales" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-white transition-colors"
        >
          <Send className="w-4 h-4" />
          Telegram
        </a>
      </div>
      
      <div className="text-xs text-white/20 uppercase tracking-widest font-bold text-center md:text-right">
        © 2026 Central Asian University. <br className="md:hidden" /> All rights reserved.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-event-accent selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Speakers />
      <Schedule />
      <RSVP />
      <Footer />
      <AIAssistant />
    </div>
  );
}
