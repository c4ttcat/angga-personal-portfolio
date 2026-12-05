import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Square,
  Volume2,
  VolumeX,
  ArrowUp,
  ExternalLink,
  Copy,
  Check,
  Disc,
  Sparkles,
  Gamepad2,
  ChevronDown,
  Shield,
  Crosshair,
  Instagram,
} from 'lucide-react';

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — EDIT DIRECTLY IN SOURCE CODE
 * ============================================================================
 */
const PORTFOLIO_CONFIG = {
  steamUrl: 'https://steamcommunity.com/profiles/76561199200782560/',
  robloxUrl: 'https://www.roblox.com/users/1254973119/profile',
  discordUsername: 'Cat',
  discordUrl: 'https://discord.com/users/712648270492467233',
  // FIG 01 — 35mm Portrait (Walking Portrait)
  portraitPhoto: '/images/35mm.webp',
  // FIG 02 — Bro's (Photos rotate every 5 seconds)
  brosPhotos: [
    { src: '/images/fig02.webp', alt: "Original group photo" },
    { src: '/images/farhan-friends.webp', alt: "Photo with a friend" },
  ],
  // FIG 03 — Scenery (Auto-cycles every 5 seconds)
  sceneryPhotos: [
    {
      src: '/images/fig03.webp',
      alt: 'Sunset over rooftops and hills',
      location: 'DUSK HORIZON // 35MM',
    },
    {
      src: '/images/fig03-3.webp',
      alt: 'Vintage red classic car parked under palm trees',
      location: 'COCONUT FARM GARDEN',
    },
    {
      src: '/images/fig03-2.webp',
      alt: 'Green park courtyard and tall trees',
      location: 'AFTERNOON COURTYARD',
    },
    {
      src: '/images/fig03-1.webp',
      alt: 'Pine trees and campus grounds',
      location: 'PINE GROVE GROUNDS',
    },
  ],
};

const STORAGE_KEYS = {
  PLAYER: 'angga_britpop_music_prefs_v1',
};

/**
 * ============================================================================
 * WEB AUDIO API — WARM 1990s BRITPOP ACOUSTIC SYNTHESIZER
 * ============================================================================
 */
class BritpopAcousticEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.step = 0;
    this.volume = 0.55;
    this.currentTrackIndex = 0;

    this.tracks = [
      { id: 'whatever', title: 'Whatever', artist: 'Oasis', album: 'Whatever (1994)', catalog: 'CRE 195', youtubeId: 'h_8kEmOtkZo', youtubeUrl: 'https://www.youtube.com/watch?v=h_8kEmOtkZo' },
      { id: 'dont-look-back-in-anger', title: "Don't Look Back in Anger", artist: 'Oasis', album: "(What's the Story) Morning Glory? (1995)", catalog: 'CRE 221', youtubeId: 'cmpRLQZkTb8', youtubeUrl: 'https://www.youtube.com/watch?v=cmpRLQZkTb8' },
      { id: 'wonderwall', title: 'Wonderwall', artist: 'Oasis', album: "(What's the Story) Morning Glory? (1995)", catalog: 'CRE 215', youtubeId: 'vU05Eksc_iM', youtubeUrl: 'https://www.youtube.com/watch?v=vU05Eksc_iM' },
      { id: 'stand-by-me', title: 'Stand By Me', artist: 'Oasis', album: 'Be Here Now (1997)', catalog: 'CRE 281', youtubeId: 'qbxCamPwMWs', youtubeUrl: 'https://www.youtube.com/watch?v=qbxCamPwMWs' },
      { id: 'slide-away', title: 'Slide Away', artist: 'Oasis', album: 'Definitely Maybe (1994)', catalog: 'CRE 176', youtubeId: 'https://www.youtube.com/results?search_query=Oasis+Slide+Away+Official+Visualiser', youtubeUrl: 'https://www.youtube.com/results?search_query=Oasis+Slide+Away+Official+Visualiser' },
    ];
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  pluckString(freq, time, duration = 2.4, velocity = 0.08) {
    if (!this.ctx || !this.masterGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 1.002, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);
    filter.frequency.exponentialRampToValueAtTime(420, time + duration * 0.85);
    filter.Q.setValueAtTime(1.2, time);

    noteGain.gain.setValueAtTime(0.0001, time);
    noteGain.gain.linearRampToValueAtTime(velocity, time + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration + 0.05);
    osc2.stop(time + duration + 0.05);
  }

  playStep() {
    if (!this.ctx || !this.isPlaying) return;
    const track = this.tracks[this.currentTrackIndex];
    const chordIndex = Math.floor(this.step / 4) % track.chords.length;
    const beatInBar = this.step % 4;
    const chord = track.chords[chordIndex];
    const now = this.ctx.currentTime;

    if (beatInBar === 0) {
      chord.forEach((freq, idx) => {
        this.pluckString(freq, now + idx * 0.032, 2.8, idx === 0 ? 0.11 : 0.065);
      });
    } else if (beatInBar === 1) {
      chord.slice(2).forEach((freq, idx) => {
        this.pluckString(freq, now + idx * 0.025, 1.8, 0.045);
      });
    } else if (beatInBar === 2) {
      chord.slice(1).forEach((freq, idx) => {
        this.pluckString(freq, now + idx * 0.022, 2.1, 0.058);
      });
      const topFreq = chord[chord.length - 1];
      this.pluckString(topFreq, now + 0.28, 1.4, 0.04);
    } else if (beatInBar === 3) {
      const pick1 = chord[2] || chord[1];
      const pick2 = chord[3] || chord[2];
      this.pluckString(pick1, now, 1.5, 0.048);
      this.pluckString(pick2, now + 0.24, 1.5, 0.045);
    }

    this.step += 1;
  }

  start(trackIndex = this.currentTrackIndex, volume = this.volume) {
    this.currentTrackIndex = trackIndex;
    this.volume = volume;
    this.initContext();

    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.isPlaying = true;
    const now = this.ctx.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(Math.max(this.volume, 0.001), now + 1.1);

    const track = this.tracks[this.currentTrackIndex];
    const beatDurationMs = (60 / track.bpm) * 1000;

    this.playStep();
    this.intervalId = setInterval(() => this.playStep(), beatDurationMs);
  }

  pause() {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.65);
  }

  stop() {
    this.pause();
    this.step = 0;
  }

  setVolume(val) {
    this.volume = val;
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(Math.max(val, 0.0001), now, 0.08);
    }
  }

  switchTrack(newIndex) {
    const wasPlaying = this.isPlaying;
    this.step = 0;
    this.currentTrackIndex = newIndex;
    if (wasPlaying) {
      this.start(newIndex, this.volume);
    }
  }
}

/**
 * ============================================================================
 * REUSABLE FRAMER MOTION EDITORIAL REVEAL WRAPPER
 * ============================================================================
 */
function EditorialReveal({ children, delay = 0, className = '', direction = 'up' }) {
  const initialOffsets = {
    up: { opacity: 0, y: 28 },
    down: { opacity: 0, y: -28 },
    left: { opacity: 0, x: 28 },
    right: { opacity: 0, x: -28 },
    scale: { opacity: 0, scale: 0.96 },
  };

  return (
    <motion.div
      className={className}
      initial={initialOffsets[direction] || initialOffsets.up}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * ============================================================================
 * ANIMATED COUNTER COMPONENT FOR CS2 RATING (0 -> 7,795)
 * ============================================================================
 */
function AnimatedStatCounter({ target = 7795, duration = 2000 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let startTimestamp = null;
    let frameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-US')}
    </span>
  );
}

/**
 * ============================================================================
 * CUSTOM PLATFORM & RANK SVG GRAPHICS
 * ============================================================================
 */
const SteamIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z" />
  </svg>
);

const RobloxIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M5.164 0L.16 18.928 18.836 24 23.84 5.072 5.164 0zm8.747 14.354l-4.265-1.158 1.158-4.265 4.265 1.158-1.158 4.265z" />
  </svg>
);

const DiscordIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const ValorantGoldEmblem = () => (
  <svg viewBox="0 0 120 120" className="w-20 h-20 drop-shadow-[0_0_16px_rgba(197,160,89,0.45)]" aria-label="Valorant Gold 1 Rank Emblem">
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5D78E" />
        <stop offset="50%" stopColor="#C5A059" />
        <stop offset="100%" stopColor="#7C5E26" />
      </linearGradient>
      <linearGradient id="innerGold" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#261E12" />
        <stop offset="100%" stopColor="#4A3819" />
      </linearGradient>
    </defs>
    <polygon points="60,8 112,60 60,112 8,60" fill="url(#innerGold)" stroke="url(#goldGrad)" strokeWidth="4" />
    <polygon points="60,20 98,60 60,100 22,60" fill="none" stroke="#F5D78E" strokeWidth="1.5" strokeOpacity="0.6" />
    <polygon points="60,30 76,62 60,88 44,62" fill="url(#goldGrad)" />
    <polygon points="60,38 68,60 60,78 52,60" fill="#FFF7E2" fillOpacity="0.7" />
    <polygon points="60,94 66,102 60,110 54,102" fill="#F5D78E" />
  </svg>
);

/**
 * ============================================================================
 * MAIN PORTFOLIO APPLICATION
 * ============================================================================
 */
export default function App() {
  const config = PORTFOLIO_CONFIG;

  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Navigation & Scroll Parallax state
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollY, setScrollY] = useState(0);

  // Identity Tabs state (0 = Valorant & Steam, 1 = Roblox)
  const [activeIdentityIndex, setActiveIdentityIndex] = useState(0);

  // FIG 02 Photo Carousel state (cycles every 5 seconds)
  const [brosIndex, setBrosIndex] = useState(0);

  useEffect(() => {
    const brosTimer = setInterval(() => {
      setBrosIndex((prev) => (prev + 1) % config.brosPhotos.length);
    }, 5000);
    return () => clearInterval(brosTimer);
  }, [config.brosPhotos.length]);

  // FIG 03 Scenery Carousel state (cycles every 5 seconds)
  const [sceneryIndex, setSceneryIndex] = useState(0);

  useEffect(() => {
    const sceneryTimer = setInterval(() => {
      setSceneryIndex((prev) => (prev + 1) % config.sceneryPhotos.length);
    }, 5000);
    return () => clearInterval(sceneryTimer);
  }, [config.sceneryPhotos.length]);

  // Hero Rotating Alias state (cycles every 5 seconds between FARHAN, ANGGA KAKAP, CAT, and KOPLO909)
  const heroAliases = useMemo(
    () => [
      { name: 'FARHAN', tag: '// INTRO / REAL NAME' },
      { name: 'ANGGA KAKAP', tag: '// VALORANT ALIASES' },
      { name: 'CAT', tag: '// STEAM ALIASES' },
      { name: 'KOPLO909', tag: '// ROBLOX ALIASES' },
    ],
    []
  );
  const [heroAliasIndex, setHeroAliasIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroAliasIndex((prev) => (prev + 1) % heroAliases.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroAliases.length]);

  // Local MP3-powered music player.
  // Place the matching MP3 files in public/audio/.
  const audioEngineRef = useRef({ tracks: [
    { id: 'whatever', title: 'Whatever', artist: 'Oasis', album: 'Whatever (1994)', catalog: 'CRE 195', src: '/audio/whatever.mp3' },
    { id: 'dont-look-back-in-anger', title: "Don't Look Back in Anger", artist: 'Oasis', album: "(What's the Story) Morning Glory? (1995)", catalog: 'CRE 221', src: '/audio/dont-look-back-in-anger.mp3' },
    { id: 'wonderwall', title: 'Wonderwall', artist: 'Oasis', album: "(What's the Story) Morning Glory? (1995)", catalog: 'CRE 215', src: '/audio/wonderwall.mp3' },
    { id: 'stand-by-me', title: 'Stand By Me', artist: 'Oasis', album: 'Be Here Now (1997)', catalog: 'CRE 281', src: '/audio/stand-by-me.mp3' },
    { id: 'slide-away', title: 'Slide Away', artist: 'Oasis', album: 'Definitely Maybe (1994)', catalog: 'CRE 176', src: '/audio/slide-away.mp3' },
  ] });
  const audioRef = useRef(null);

  const [playerPrefs, setPlayerPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PLAYER);
      return saved
        ? { trackIndex: 0, volume: 0.55, ...JSON.parse(saved), minimized: true }
        : { trackIndex: 0, volume: 0.55, minimized: true };
    } catch {
      return { trackIndex: 0, volume: 0.55, minimized: true };
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Try to start the selected MP3 as soon as a visitor opens the website.
  // Browsers may block audible autoplay until the visitor interacts with the page.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = playerPrefs.volume;
    const startPlayback = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        // The visitor can start playback using the existing Play button.
      }
    };
    startPlayback();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PLAYER, JSON.stringify(playerPrefs));
    } catch {
      // Ignore storage errors
    }
  }, [playerPrefs]);


  // Scroll listener for parallax & active navigation indicator
  useEffect(() => {
    const sections = ['hero', 'about', 'identities', 'stats', 'socials'];

    const handleScroll = () => {
      setScrollY(window.scrollY);
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  // MP3 Music Player Handlers
  const handlePlayMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : playerPrefs.volume;
    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsPlaying(false);
        showToast('Autoplay may be blocked by your browser. Press Play to start the music.');
      });
  };

  const handlePauseMusic = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const handleStopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const handleSelectTrack = (idx) => {
    setPlayerPrefs((prev) => ({ ...prev, trackIndex: idx }));
    setIsPlaying(true);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setPlayerPrefs((prev) => ({ ...prev, volume: val }));
    setIsMuted(val === 0);
    if (audioRef.current) audioRef.current.volume = val;
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.volume = nextMuted ? 0 : playerPrefs.volume;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : playerPrefs.volume;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [playerPrefs.trackIndex]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyDiscord = () => {
    navigator.clipboard?.writeText(config.discordUsername);
    setCopiedDiscord(true);
    showToast(`Copied Discord username: ${config.discordUsername}`);
    setTimeout(() => setCopiedDiscord(false), 2500);
  };

  const handleExternalSocialClick = (e, url, platformName) => {
    if (!url || url.startsWith('[INSERT')) {
      e.preventDefault();
      showToast(`${platformName} profile link placeholder — update PORTFOLIO_CONFIG in App.jsx.`);
    }
  };

  const currentTrack = audioEngineRef.current.tracks[playerPrefs.trackIndex];
  const currentBrosPhoto = config.brosPhotos[brosIndex];
  const currentScenery = config.sceneryPhotos[sceneryIndex];

  const navItems = [
    { id: 'hero', label: '01. INTRO' },
    { id: 'about', label: '02. ABOUT' },
    { id: 'identities', label: '03. IDENTITIES' },
    { id: 'stats', label: '04. STATS' },
    { id: 'socials', label: '05. CONNECT' },
  ];

  // One actual Oasis photograph supplied for each section (served locally).
  // This keeps the backgrounds reliable offline and makes the Oasis theme visible.
  const sectionBackgrounds = {
    hero: '/images/oasis-bg/intro-concert.jpg',
    about: '/images/oasis-bg/about-band.jpg',
    identities: '/images/oasis-bg/identities-backstage.jpg',
    stats: '/images/oasis-bg/stats-blue-era.webp',
    socials: '/images/oasis-bg/contact-crowd.jpg',
  };

  // Warm the browser image cache before the visitor navigates between sections.
  // This reduces first-transition stutter, especially on mobile connections/devices.
  useEffect(() => {
    const backgroundUrls = [
      '/images/oasis-bg/intro-concert.jpg',
      '/images/oasis-bg/about-band.jpg',
      '/images/oasis-bg/identities-backstage.jpg',
      '/images/oasis-bg/stats-blue-era.webp',
      '/images/oasis-bg/contact-crowd.jpg',
    ];
    backgroundUrls.forEach((url) => {
      const image = new Image();
      image.decoding = 'async';
      image.src = url;
    });
  }, []);

  const identities = [
    {
      number: '01',
      tabLabel: 'VALORANT & STEAM',
      badge: 'COMPETITIVE & TACTICAL',
      displayName: 'Angga Kakap',
      subIdentity: 'Steam / Gaming Identity: "Cat"',
      accent: '#C5A059',
    },
    {
      number: '02',
      tabLabel: 'ROBLOX',
      badge: 'SINGLE ACCOUNT • DDS',
      displayName: 'Gently (@koplo909)',
      subIdentity: 'One Account • Favorite Experience: Drag Drive Simulator (DDS)',
      accent: '#8FA893',
    },
  ];

  return (
    <div className="min-h-screen bg-[#071426] text-[#F3EFE6] selection:bg-[#C5A059] selection:text-[#111C15] relative overflow-x-hidden font-serif">
      {/* Full-page Oasis photo backdrop: one image per section, softly crossfaded. */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activeSection}
            className="section-bg-motion absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${sectionBackgrounds[activeSection] || sectionBackgrounds.hero}")` }}
            initial={{ opacity: 0, scale: 1.055 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.35, ease: 'easeInOut' }, scale: { duration: 9, ease: 'linear' } }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,12,28,0.58)_0%,rgba(5,15,34,0.64)_52%,rgba(3,9,22,0.76)_100%)]" />
        <div className="absolute inset-0 opacity-[0.12] mix-blend-soft-light oasis-grain" />
      </div>

      {/* Google Fonts & Custom Vintage Styling */}
      <style>{`
        /* Mobile performance: keep the visual identity, remove costly full-screen filters. */
        @media (max-width: 767px) {
          .section-bg-motion {
            transform: none !important;
            transition: opacity 380ms ease-in-out !important;
            will-change: opacity;
          }
          .oasis-grain,
          .film-grain {
            display: none !important;
          }
          [class*="backdrop-blur"] {
            -webkit-backdrop-filter: none !important;
            backdrop-filter: none !important;
          }
        }

        .oasis-grain { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.42'/%3E%3C/svg%3E"); }
        @import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=IBM+Plex+Mono:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Oswald:wght@500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,900&display=swap');

        html {
          scroll-behavior: smooth;
        }

        .font-hero-britpop {
          font-family: 'Abril Fatface', 'Playfair Display', Georgia, serif;
        }

        .font-display-serif {
          font-family: 'Playfair Display', Georgia, serif;
        }

        .font-condensed {
          font-family: 'Oswald', Impact, sans-serif;
        }

        .font-editorial {
          font-family: 'Lora', Georgia, serif;
        }

        .font-mono-tape {
          font-family: 'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace;
          font-weight: 500;
        }

        .film-grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.14'/%3E%3C/svg%3E");
        }

        .vinyl-grooves {
          background: repeating-radial-gradient(
            circle at center,
            rgba(243, 239, 230, 0.03) 0px,
            rgba(243, 239, 230, 0.03) 2px,
            transparent 2px,
            transparent 7px
          );
        }

        @keyframes eqBounce1 {
          0%, 100% { height: 22%; }
          50% { height: 92%; }
        }
        @keyframes eqBounce2 {
          0%, 100% { height: 78%; }
          40% { height: 25%; }
          80% { height: 98%; }
        }
        @keyframes eqBounce3 {
          0%, 100% { height: 40%; }
          60% { height: 88%; }
        }
        @keyframes eqBounce4 {
          0%, 100% { height: 85%; }
          35% { height: 30%; }
          70% { height: 75%; }
        }

        .eq-bar-1 { animation: eqBounce1 0.85s ease-in-out infinite; }
        .eq-bar-2 { animation: eqBounce2 0.68s ease-in-out infinite; }
        .eq-bar-3 { animation: eqBounce3 0.95s ease-in-out infinite; }
        .eq-bar-4 { animation: eqBounce4 0.74s ease-in-out infinite; }

        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-vinyl-spin {
          animation: slowSpin 9s linear infinite;
        }
      `}</style>

      {/* Global Subtle Film Grain & Warm Vignette Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-40 film-grain mix-blend-overlay opacity-75"
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 pointer-events-none z-30"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 55%, rgba(8, 13, 10, 0.58) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-20 right-4 sm:right-8 z-50 bg-[#1B2B21] border border-[#C5A059] text-[#F3EFE6] px-4 py-3 shadow-2xl flex items-center gap-3 font-mono-tape text-xs tracking-wide"
          >
            <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          VINTAGE-INSPIRED NAVIGATION BAR
      ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#071426]/92 backdrop-blur-md border-b border-[#F3EFE6]/15 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          {/* Creation Records-style Monogram */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="border-2 border-[#F3EFE6] px-2 py-0.5 bg-[#16241B] group-hover:bg-[#F3EFE6] group-hover:text-[#111C15] transition-colors">
              <span className="font-display-serif font-black italic tracking-tighter text-base sm:text-lg">
                farhan.
              </span>
            </div>
            <span className="hidden md:inline-block font-mono-tape text-[11px] uppercase tracking-[0.2em] text-[#E5DEC9]/70">
              CRE LP 169 // EST. 90S SPIRIT
            </span>
          </button>

          {/* Desktop Navigation Links with Animated Active Indicator */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3 py-2 font-mono-tape text-xs tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'text-[#C5A059] font-bold'
                      : 'text-[#E5DEC9]/75 hover:text-[#F3EFE6]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveBar"
                      layout="position"
                      className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#C5A059] will-change-transform"
                      transition={{
                        layout: {
                          type: 'tween',
                          duration: 0.48,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Archive Edition Tag */}
          <div className="flex items-center">
            <span className="font-mono-tape text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#C5A059] border border-[#C5A059]/40 px-2.5 py-1 bg-[#18271E]">
              ARCHIVE // READ-ONLY
            </span>
          </div>
        </div>

        {/* Mobile Compact Nav Strip */}
        <div className="flex md:hidden items-center justify-around border-t border-[#F3EFE6]/10 bg-[#0E1711]/95 py-1.5 px-2 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-2 py-1 font-mono-tape text-[10px] tracking-widest whitespace-nowrap ${
                  isActive ? 'text-[#C5A059] underline underline-offset-4' : 'text-[#E5DEC9]/70'
                }`}
              >
                {item.label.split('. ')[1]}
              </button>
            );
          })}
        </div>
      </header>

      {/* =====================================================================
          1. HERO SECTION — INTRODUCTION
      ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-4 sm:px-8 lg:px-16 overflow-hidden border-b border-[#F3EFE6]/15"
      >
        {/* Top Sleeve Metadata Row */}
        <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-4">
          <EditorialReveal delay={100}>
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-[#F3EFE6] text-[#111C15] border-2 border-[#111C15] shadow-[4px_4px_0px_#C5A059]">
              <span className="w-2 h-2 rounded-full bg-[#16241B] animate-pulse" />
              <span className="font-mono-tape font-bold text-xs sm:text-sm tracking-[0.24em] uppercase">
                WELCOME TO MY PRESONAL WEB
              </span>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={200}>
            <div className="font-mono-tape text-xs text-[#E5DEC9]/75 tracking-[0.18em] uppercase border border-[#E5DEC9]/25 px-3 py-1 bg-[#111C15]/60">
              STEREO • 33⅓ RPM • MANCHESTER / INTERNET ARCHIVE
            </div>
          </EditorialReveal>
        </div>

        {/* Center Main Editorial Title */}
        <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-12">
          <EditorialReveal delay={250}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="font-mono-tape text-xs sm:text-sm uppercase tracking-[0.28em] text-[#C5A059]">
                MY ALIASES {heroAliases[heroAliasIndex].tag}
              </p>
              <div className="inline-flex items-center gap-1.5 ml-1" aria-label="Switch Hero Alias">
                {heroAliases.map((alias, idx) => (
                  <button
                    key={alias.name}
                    type="button"
                    onClick={() => setHeroAliasIndex(idx)}
                    aria-label={`Show ${alias.name}`}
                    title={`Alias: ${alias.name}`}
                    className={`h-1.5 transition-all duration-300 ${
                      heroAliasIndex === idx
                        ? 'w-6 bg-[#C5A059]'
                        : 'w-2 bg-[#E5DEC9]/35 hover:bg-[#E5DEC9]/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={400}>
            <h1 className="font-display-serif font-black uppercase tracking-tight text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] leading-[0.92] text-[#F3EFE6] drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
              HELLO,
              <br />
              <span className="inline-flex flex-wrap items-baseline gap-x-4 mt-1">
                <span>I&apos;M</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroAliases[heroAliasIndex].name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-hero-britpop not-italic font-normal tracking-[-0.02em] text-[#E5DEC9] inline-block"
                  >
                    {heroAliases[heroAliasIndex].name}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
          </EditorialReveal>

          <EditorialReveal delay={580}>
            <div className="mt-8 sm:mt-10 max-w-2xl border-l-2 border-[#C5A059] pl-5 sm:pl-6 py-1 bg-[#0E1711]/45 backdrop-blur-[2px]">
              <p className="font-editorial italic text-xl sm:text-2xl md:text-[1.7rem] leading-relaxed text-[#F3EFE6]/95">
                &ldquo;A Guy that just love music, games and cats.&rdquo;
              </p>
            </div>
          </EditorialReveal>

          {/* Quick Action Pills */}
          <EditorialReveal delay={740}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToSection('about')}
                className="px-6 py-3.5 bg-[#F3EFE6] text-[#111C15] hover:bg-[#C5A059] hover:text-[#111C15] font-condensed uppercase tracking-[0.18em] text-sm sm:text-base font-bold transition-all shadow-[5px_5px_0px_rgba(197,160,89,0.45)] active:translate-y-0.5"
              >
                READ THE LINER NOTES
              </button>
              <button
                onClick={() => {
                  if (!isPlaying) handlePlayMusic();
                  else handlePauseMusic();
                }}
                className="px-6 py-3.5 border border-[#F3EFE6]/50 bg-[#16241B]/80 hover:border-[#C5A059] hover:text-[#C5A059] text-[#F3EFE6] font-mono-tape uppercase tracking-[0.16em] text-xs sm:text-sm flex items-center gap-2.5 transition-all"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-[#C5A059]" />
                    <span>PAUSE OASIS TAPE</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-[#C5A059]" />
                    <span>SPIN OASIS SOUNDTRACK</span>
                  </>
                )}
              </button>
            </div>
          </EditorialReveal>
        </div>

        {/* Bottom Scrolling Indicator */}
        <div className="relative z-10 max-w-7xl w-full mx-auto flex items-center justify-between border-t border-[#F3EFE6]/15 pt-5">
          <span className="font-mono-tape text-[11px] uppercase tracking-[0.22em] text-[#E5DEC9]/60">
            DEFINITELY MAYBE // MORNING GLORY EDITION
          </span>

          <button
            onClick={() => scrollToSection('about')}
            className="group flex items-center gap-3 text-[#F3EFE6]/80 hover:text-[#C5A059] transition-colors focus:outline-none"
          >
            <span className="font-mono-tape text-xs uppercase tracking-[0.25em]">
              SCROLL TO EXPLORE
            </span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-7 h-7 rounded-full border border-current flex items-center justify-center"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </button>
        </div>
      </section>

      {/* =====================================================================
          2. ABOUT ME — WHO AM I? (90s British Music Magazine Editorial)
      ===================================================================== */}
      <section
        id="about"
        className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-16 bg-[#061326]/75 text-[#F4F8FF] border-b border-[#78AFFF]/35"
      >
        <div className="max-w-7xl mx-auto">
          {/* Magazine Issue Masthead Bar */}
          <EditorialReveal>
            <div className="flex flex-wrap items-center justify-between gap-2 border-y-2 border-[#9BBBE8]/60 py-2.5 mb-12 font-mono-tape text-xs uppercase tracking-[0.2em] text-[#C4D8F5]">
              <span>ISSUE NO. 01 — THE PERSONAL ARCHIVE</span>
              <span>FEATURE STORY // WHO IS FARHAN?</span>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Staggered Polaroids & Vintage Aesthetic Photography */}
            <div className="lg:col-span-5 space-y-8">
              {/* FIG 01 — Primary Personal Portrait Polaroid Frame */}
              <EditorialReveal direction="right" delay={100}>
                <div className="relative bg-[#FAF7F0] p-4 pb-8 border border-[#141D17]/25 shadow-[10px_12px_0px_#16241B] -rotate-1 hover:rotate-0 transition-transform duration-500">
                  {/* Vintage Masking Tape Strip */}
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#D8CCA8]/85 border border-[#6E5D4F]/25 rotate-1 shadow-sm z-10"
                    aria-hidden="true"
                  />

                  <div className="aspect-[4/4] w-full bg-[#1E2B22] overflow-hidden relative border border-[#141D17]/20">
                    <img
                      src={config.portraitPhoto}
                      alt="Angga walking at night — 35mm portrait"
                      className="w-full h-full object-cover object-center sepia-[0.14] contrast-[1.04]"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle at center, transparent 58%, rgba(20, 29, 23, 0.35) 100%)',
                      }}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between font-mono-tape text-xs text-[#4A4E4D]">
                    <span>FIG 01. FARHAN // 35MM PORTRAIT</span>
                    <span>KODAK GOLD 400</span>
                  </div>
                </div>
              </EditorialReveal>

              {/* Secondary Staggered Aesthetic Photographs (FIG 02 Bro's & FIG 03 Scenery) */}
              <div className="grid grid-cols-2 gap-5 pt-2">
                {/* FIG 02 — Bro's (Group Photo) */}
                <EditorialReveal delay={220}>
                  <div className="bg-[#FAF7F0] p-3 pb-6 border border-[#141D17]/20 shadow-[6px_6px_0px_#6E5D4F] rotate-2 hover:rotate-0 transition-transform duration-500">
                    <div className="aspect-square bg-[#242B28] relative overflow-hidden border border-[#141D17]/15">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentBrosPhoto.src}
                          src={currentBrosPhoto.src}
                          alt={currentBrosPhoto.alt}
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.65, ease: 'easeOut' }}
                          className="absolute inset-0 w-full h-full object-cover object-center sepia-[0.12] contrast-[1.03]"
                        />
                      </AnimatePresence>
                    </div>
                    <p className="mt-2.5 font-mono-tape text-[10px] uppercase tracking-wider text-[#4A4E4D] font-bold">
                      FIG 02. Bro&apos;s
                    </p>
                  </div>
                </EditorialReveal>

                {/* FIG 03 — Scenery (Auto-cycles every 5 seconds through the remaining 4 photos) */}
                <EditorialReveal delay={320}>
                  <div className="bg-[#FAF7F0] p-3 pb-6 border border-[#141D17]/20 shadow-[6px_6px_0px_#16241B] -rotate-2 hover:rotate-0 transition-transform duration-500 mt-5">
                    <div className="aspect-square bg-[#1E1A16] relative overflow-hidden border border-[#141D17]/15">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentScenery.src}
                          src={currentScenery.src}
                          alt={currentScenery.alt}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.65, ease: 'easeOut' }}
                          className="w-full h-full object-cover object-center sepia-[0.14] contrast-[1.04]"
                        />
                      </AnimatePresence>

                      {/* Subtle 35mm Reel Frame Indicator Dots */}
                      <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1 bg-[#111C15]/75 px-1.5 py-1 backdrop-blur-[1px]">
                        {config.sceneryPhotos.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setSceneryIndex(idx)}
                            aria-label={`View scenery photo ${idx + 1}`}
                            className={`h-1 transition-all duration-300 ${
                              sceneryIndex === idx
                                ? 'w-3 bg-[#C5A059]'
                                : 'w-1 bg-[#F3EFE6]/45 hover:bg-[#F3EFE6]/80'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-1">
                      <p className="font-mono-tape text-[10px] uppercase tracking-wider text-[#4A4E4D] font-bold">
                        FIG 03. Scenery
                      </p>
                      <span className="font-mono-tape text-[9px] text-[#6E5D4F]">
                        0{sceneryIndex + 1}/0{config.sceneryPhotos.length}
                      </span>
                    </div>
                  </div>
                </EditorialReveal>
              </div>
            </div>

            {/* Right Column: Editorial Headline, Biography, Interests & Music Taste */}
            <div className="lg:col-span-7 space-y-8">
              <EditorialReveal delay={120}>
                <span className="inline-block font-mono-tape text-xs uppercase tracking-[0.25em] text-[#9FC5FF] mb-2">
                  02 // EDITORIAL PROFILE
                </span>
                <h2 className="font-display-serif font-black uppercase text-4xl sm:text-6xl !text-[#FFFFFF] leading-[0.98] tracking-tight drop-shadow-[0_3px_20px_rgba(0,0,0,0.95)]">
                  A LITTLE ABOUT ME
                </h2>
              </EditorialReveal>

              <EditorialReveal delay={220}>
                <p className="font-editorial text-xl sm:text-2xl font-medium leading-relaxed !text-[#F4F8FF] border-l-4 border-[#78AFFF] pl-5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                  &ldquo;I&apos;m Farhan, but you might know me by different names across different platforms. From Steam, Valorant, Roblox or even IRL, each platform has its own version of me.&rdquo;
                </p>
              </EditorialReveal>

              {/* Short Biography in Two-Column Magazine Prose */}
              <EditorialReveal delay={300}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-editorial text-base leading-relaxed !text-[#EAF2FF] pt-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                  <p>
                    <span className="float-left font-display-serif font-black text-5xl leading-[0.85] mr-3 mt-1 text-[#8DBBFF]">
                      A
                    </span>
                    ll i do is play Counter Strike 2, Valorant, Roblox, doomscrolling, or just hanging out with friends online.
                  </p>
                  <p>
                    It just a personal web for myself, no corporate polish, just the usernames I go by, the games I play, and the music that i listen to.
                  </p>
                </div>
              </EditorialReveal>

              {/* Personal Interests & Favorite Music Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 pt-4 border-t border-[#9BBBE8]/35">
                {/* Personal Interests */}
                <EditorialReveal delay={360}>
                  <div className="bg-[#0A1B33]/95 border border-[#78AFFF]/45 p-5 shadow-[6px_6px_0px_#142D50]">
                    <h3 className="font-condensed uppercase tracking-[0.18em] text-sm font-bold text-[#B9D7FF] mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#78AFFF]" />
                      PERSONAL INTERESTS
                    </h3>
                    <ul className="space-y-2 font-mono-tape text-sm sm:text-base text-[#EAF2FF]">
                      <li className="flex items-center gap-2">
                        <span className="text-[#78AFFF]">■</span> Cats
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#78AFFF]">■</span> Britpop, Indie, Ska, &amp; Rock
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#78AFFF]">■</span> Competitive &amp; Tactical Shooters
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-[#78AFFF]">■</span> WRC (World Rally Championship)
                      </li>
                    </ul>
                  </div>
                </EditorialReveal>

                {/* Favorite Music & Artists */}
                <EditorialReveal delay={440}>
                  <div className="bg-[#0A1B33]/95 text-[#F4F8FF] border border-[#78AFFF]/45 p-5 shadow-[6px_6px_0px_#142D50]">
                    <h3 className="font-condensed uppercase tracking-[0.18em] text-sm font-bold text-[#9FC5FF] mb-3 flex items-center gap-2">
                      <Disc className="w-4 h-4 text-[#78AFFF]" />
                      HEAVY ROTATION / ARTISTS
                    </h3>
                    <ul className="space-y-2 font-mono-tape text-sm sm:text-base text-[#E5DEC9]">
                      <li className="flex items-center justify-between gap-2 border-b border-[#F3EFE6]/10 pb-1">
                        <span className="font-bold text-[#F3EFE6]">Oasis</span>
                        <span className="text-[11px] text-[#9FC5FF] text-right">Definitely Maybe / Morning Glory</span>
                      </li>
                      <li className="flex items-center justify-between gap-2 border-b border-[#F3EFE6]/10 pb-1">
                        <span className="font-bold text-[#F3EFE6]">Madness</span>
                        <span className="text-[11px] text-[#E5DEC9]/75 text-right">One Step Beyond</span>
                      </li>
                      <li className="flex items-center justify-between gap-2 border-b border-[#F3EFE6]/10 pb-1">
                        <span className="font-bold text-[#F3EFE6]">Perunggu</span>
                        <span className="text-[11px] text-[#E5DEC9]/75 text-right">Memorandum</span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#F3EFE6]">rumahsakit</span>
                        <span className="text-[11px] text-[#E5DEC9]/75 text-right">1+2</span>
                      </li>
                    </ul>
                  </div>
                </EditorialReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. MY IDENTITIES — DIFFERENT NAMES, SAME PERSON
      ===================================================================== */}
      <section
        id="identities"
        className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-16 bg-[#101912]/35 text-[#F3EFE6] border-b border-[#F3EFE6]/15 vinyl-grooves"
      >
        <div className="max-w-7xl mx-auto">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-mono-tape text-xs uppercase tracking-[0.25em] text-[#C5A059] block mb-2">
                  03 // ALTER EGOS &amp; ALIASES
                </span>
                <h2 className="font-display-serif font-black uppercase text-4xl sm:text-6xl leading-none tracking-tight">
                  MY IDENTITIES
                </h2>
                <p className="font-editorial italic text-lg sm:text-xl text-[#E5DEC9]/80 mt-3">
                  Different names, same person — switch sleeves to inspect each persona.
                </p>
              </div>

              {/* Interactive Vinyl-Sleeve Selector Tabs */}
              <div
                className="flex flex-wrap gap-2 bg-[#0C140F] p-1.5 border border-[#F3EFE6]/15"
                role="tablist"
                aria-label="Identity Profiles"
              >
                {identities.map((item, idx) => {
                  const active = activeIdentityIndex === idx;
                  return (
                    <button
                      key={item.number}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIdentityIndex(idx)}
                      className={`px-4 py-2.5 font-mono-tape text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
                        active
                          ? 'bg-[#F3EFE6] text-[#111C15] font-bold shadow-[3px_3px_0px_#C5A059]'
                          : 'text-[#E5DEC9]/70 hover:text-[#F3EFE6] hover:bg-[#1B2B21]'
                      }`}
                    >
                      <span className="opacity-65">#{item.number}</span>
                      <span>{item.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </EditorialReveal>

          {/* Animated Showcase Container for Active Identity Card */}
          <div className="relative min-h-[460px]">
            <AnimatePresence mode="wait">
              {/* PROFILE 01 — VALORANT & STEAM */}
              {activeIdentityIndex === 0 && (
                <motion.div
                  key="profile-01"
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#18261E] border-2 border-[#C5A059]/60 p-6 sm:p-10 shadow-[12px_12px_0px_#0B120E]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3EFE6]/15 pb-6 mb-8">
                    <div className="flex items-center gap-4">
                      {/* Steam Cat Profile Picture + label below the frame */}
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#0E1711] border-2 border-[#C5A059] p-1.5 relative shadow-lg overflow-hidden">
                          <img
                            src="/images/steam-cat-avatar.png"
                            alt="Steam Cat profile picture"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="font-mono-tape text-[10px] sm:text-xs uppercase tracking-widest text-[#C5A059] font-bold text-center">
                          STEAM: CAT
                        </span>
                      </div>

                      <div>
                        <span className="inline-block px-2.5 py-0.5 bg-[#C5A059]/20 border border-[#C5A059]/50 text-[#C5A059] font-mono-tape text-[11px] uppercase tracking-widest mb-1.5">
                          PROFILE 01 // VALORANT &amp; STEAM
                        </span>
                        <h3 className="font-display-serif font-black text-3xl sm:text-5xl text-[#F3EFE6]">
                          Angga Kakap
                        </h3>
                        <p className="font-mono-tape text-sm text-[#E5DEC9]/80 mt-1">
                          Steam / Gaming Identity: <span className="text-[#C5A059] font-bold">&ldquo;Cat&rdquo;</span>
                        </p>
                      </div>
                    </div>

                    {/* Stylish Gaming Statistics Summary */}
                    <div className="flex flex-wrap gap-4">
                      <div className="bg-[#0F1813] border border-[#C5A059]/40 px-4 py-3">
                        <span className="block font-mono-tape text-[10px] uppercase tracking-widest text-[#E5DEC9]/65">
                          COUNTER-STRIKE 2 RATING
                        </span>
                        <span className="font-condensed font-bold text-2xl sm:text-3xl text-[#C5A059] tracking-wide">
                          7,795
                        </span>
                      </div>
                      <div className="bg-[#0F1813] border border-[#C5A059]/40 px-4 py-3">
                        <span className="block font-mono-tape text-[10px] uppercase tracking-widest text-[#E5DEC9]/65">
                          VALORANT RANK
                        </span>
                        <span className="font-condensed font-bold text-2xl sm:text-3xl text-[#F3EFE6] tracking-wide">
                          GOLD 1
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Valorant & Counter-Strike Dedicated Visual Banners */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Valorant-Themed Visual Card */}
                    <div className="group relative overflow-hidden border border-[#F3EFE6]/20 bg-gradient-to-br from-[#2B1B1D] via-[#1A1617] to-[#111C15] p-6">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <span className="font-mono-tape text-[10px] uppercase tracking-[0.22em] text-[#E08E79]">
                            RIOT ID: Angga Kakap#08214
                          </span>
                          <h4 className="font-condensed uppercase text-2xl font-bold tracking-wider text-[#F3EFE6] mt-1">
                            VALORANT DIVISION
                          </h4>
                        </div>
                        <Crosshair className="w-7 h-7 text-[#E08E79]/80 group-hover:rotate-90 transition-transform duration-500" />
                      </div>
                      <p className="font-editorial text-sm text-[#E5DEC9]/80 mb-5">
                        I main Cypher. but i can play Fade, Miks, Clove, Iso, Gekko, &amp; Killjoy.
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-[#F3EFE6]/10 font-mono-tape text-xs">
                        <span className="text-[#C5A059]">CURRENT RANK: GOLD 1</span>
                        <span className="text-[#E5DEC9]/55">SERVER: SG</span>
                      </div>
                    </div>

                    {/* Counter-Strike-Themed Visual Card */}
                    <div className="group relative overflow-hidden border border-[#F3EFE6]/20 bg-gradient-to-br from-[#292318] via-[#1A1A16] to-[#111C15] p-6">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <span className="font-mono-tape text-[10px] uppercase tracking-[0.22em] text-[#C5A059]">
                            PREMIER : 7,795 // STEAM: CAT
                          </span>
                          <h4 className="font-condensed uppercase text-2xl font-bold tracking-wider text-[#F3EFE6] mt-1">
                            COUNTER-STRIKE 2
                          </h4>
                        </div>
                        <Shield className="w-7 h-7 text-[#C5A059]/85 group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <p className="font-editorial text-sm text-[#E5DEC9]/80 mb-5">
                        I mostly solo queue, i know some lineups in the game, and i&apos;m a hardstuck silver
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-[#F3EFE6]/10 font-mono-tape text-xs">
                        <span className="text-[#C5A059]">CS RATING: 7,795</span>
                        <span className="text-[#E5DEC9]/55">STATUS: ACTIVE</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PROFILE 02 — ROBLOX (SINGLE ACCOUNT: koplo909 / Gently) */}
              {activeIdentityIndex === 1 && (
                <motion.div
                  key="profile-02"
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#18261E] border-2 border-[#8FA893]/60 p-6 sm:p-10 shadow-[12px_12px_0px_#0B120E]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#F3EFE6]/15 pb-6 mb-8">
                    <div className="flex items-center gap-5">
                      {/* Roblox Avatar Showcase Frame */}
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#0E1711] border-2 border-[#8FA893] p-1 shrink-0 relative overflow-hidden">
                        <img
                          src="/images/roblox-avatar.webp"
                          alt="Farhan's Roblox avatar wearing round red sunglasses"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div>
                        <span className="inline-block px-2.5 py-0.5 bg-[#8FA893]/20 border border-[#8FA893]/50 text-[#8FA893] font-mono-tape text-[11px] uppercase tracking-widest mb-1.5">
                          PROFILE 02 // ROBLOX UNIVERSE
                        </span>
                        <div className="flex flex-wrap items-baseline gap-3">
                          <h3 className="font-display-serif font-black text-3xl sm:text-5xl text-[#F3EFE6]">
                            Gently
                          </h3>
                          <span className="font-mono-tape text-sm sm:text-base text-[#8FA893] font-bold">
                            (@koplo909)
                          </span>
                        </div>
                        <p className="font-mono-tape text-xs sm:text-sm text-[#E5DEC9]/75 mt-1">
                          Single Roblox Account • Display Name: <span className="text-[#F3EFE6]">Gently</span> / Username: <span className="text-[#8FA893]">@koplo909</span>
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-2.5 bg-[#0F1813] border border-[#8FA893]/40 font-mono-tape text-xs text-[#8FA893]">
                      SINGLE ACCOUNT // VERIFIED ARCHIVE
                    </div>
                  </div>

                  {/* Single Roblox Account & Favorite Experience: Drag Drive Simulator (DDS) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Account Overview Card */}
                    <div className="bg-[#0F1813] border border-[#F3EFE6]/15 p-5 flex flex-col justify-between">
                      <div className="aspect-video bg-[#0B151E] border border-[#8FA893]/25 mb-4 relative overflow-hidden">
                        <img
                          src="/images/roblox-identity.webp"
                          alt="Roblox identity scene with Farhan and a friend beneath the Pasundan quote"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07111D]/65 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 font-mono-tape text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white drop-shadow-lg">
                          GENTLY // ROBLOX IDENTITY
                        </span>
                      </div>
                      <div>
                        <span className="font-mono-tape text-[10px] uppercase tracking-[0.2em] text-[#8FA893] block mb-1">
                          ROBLOX IDENTITY
                        </span>
                        <p className="font-editorial text-sm text-[#E5DEC9]/85 leading-relaxed">
                          Playing under <strong className="text-[#F3EFE6]">koplo909</strong> (display name <strong className="text-[#8FA893]">Gently</strong>) — hanging out with friends, cruising servers, and jumping into classic experiences.
                        </p>
                      </div>
                    </div>

                    {/* Favorite Experience Card: Drag Drive Simulator (DDS) */}
                    <div className="bg-[#0F1813] border border-[#C5A059]/35 p-5 flex flex-col justify-between">
                      <div className="aspect-video bg-[#111820] border border-[#C5A059]/25 mb-4 relative overflow-hidden">
                        <img
                          src="/images/favorite-experience.webp"
                          alt="Three motorcycles lined up at the Drag Drive Simulator location"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080E16]/60 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 font-mono-tape text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white drop-shadow-lg">
                          DRAG DRIVE SIMULATOR // DDS
                        </span>
                      </div>
                      <div>
                        <span className="font-mono-tape text-[10px] uppercase tracking-[0.2em] text-[#C5A059] block mb-1">
                          FAVORITE EXPERIENCE
                        </span>
                        <h4 className="font-condensed uppercase text-xl font-bold tracking-wider text-[#F3EFE6] mb-1">
                          DRAG DRIVE SIMULATOR (DDS)
                        </h4>
                        <p className="font-editorial text-sm text-[#E5DEC9]/85 leading-relaxed">
                          My go-to Roblox experience — tuning builds, staging at the strip, and running quarter-mile pulls in <strong className="text-[#C5A059]">Drag Drive Simulator</strong>.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. MY GAMING STATS — ONLY THE TWO REQUESTED STATISTICS
      ===================================================================== */}
      <section
        id="stats"
        className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-16 bg-[#0E1711]/35 text-[#F3EFE6] border-b border-[#F3EFE6]/15"
      >
        <div className="max-w-6xl mx-auto">
          <EditorialReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="font-mono-tape text-xs uppercase tracking-[0.26em] text-[#C5A059] block mb-3">
                04 // VERIFIED RECORD
              </span>
              <h2 className="font-display-serif font-black uppercase text-4xl sm:text-6xl tracking-tight text-[#F3EFE6]">
                MY GAMING STATS
              </h2>
              <p className="font-editorial italic text-lg text-[#E5DEC9]/75 mt-3">
                Current competitive standing across Tactical Shooters.
              </p>
            </div>
          </EditorialReveal>

          {/* Two Large Vintage Amplifier / Scoreboard Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* STAT 01: COUNTER-STRIKE 2 — 7,795 Rating */}
            <EditorialReveal delay={120} direction="up">
              <div className="group relative bg-[#16241B] border-2 border-[#C5A059]/70 p-8 sm:p-10 shadow-[0_0_40px_rgba(197,160,89,0.12)] hover:shadow-[0_0_55px_rgba(197,160,89,0.24)] transition-all duration-500 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #F3EFE6 1px, transparent 1px), linear-gradient(to bottom, #F3EFE6 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[#F3EFE6]/15 pb-4 mb-8">
                  <span className="font-mono-tape text-xs uppercase tracking-[0.22em] text-[#C5A059]">
                    PREMIER STANDING
                  </span>
                  <Gamepad2 className="w-6 h-6 text-[#C5A059]" />
                </div>

                <div className="relative z-10">
                  <h3 className="font-condensed uppercase text-2xl sm:text-3xl font-bold tracking-[0.12em] text-[#E5DEC9]">
                    COUNTER-STRIKE 2
                  </h3>

                  <div className="mt-5 flex items-baseline gap-3">
                    <div className="font-display-serif font-black text-6xl sm:text-7xl text-[#F3EFE6] drop-shadow-[0_0_20px_rgba(197,160,89,0.35)]">
                      <AnimatedStatCounter target={7795} duration={2100} />
                    </div>
                    <span className="font-mono-tape text-sm sm:text-base uppercase tracking-[0.2em] text-[#C5A059] font-bold">
                      Rating
                    </span>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#F3EFE6]/10 flex items-center justify-between font-mono-tape text-xs text-[#E5DEC9]/70">
                    <span>ALIAS: CAT</span>
                    <span className="px-2.5 py-0.5 bg-[#C5A059]/20 border border-[#C5A059]/50 text-[#C5A059]">
                      CS2 PREMIER
                    </span>
                  </div>
                </div>
              </div>
            </EditorialReveal>

            {/* STAT 02: VALORANT — GOLD 1 */}
            <EditorialReveal delay={260} direction="up">
              <div className="group relative bg-[#16241B] border-2 border-[#C5A059]/70 p-8 sm:p-10 shadow-[0_0_40px_rgba(197,160,89,0.12)] hover:shadow-[0_0_55px_rgba(197,160,89,0.24)] transition-all duration-500 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 85% 25%, rgba(197,160,89,0.5) 0%, transparent 55%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[#F3EFE6]/15 pb-4 mb-8">
                  <span className="font-mono-tape text-xs uppercase tracking-[0.22em] text-[#C5A059]">
                    COMPETITIVE ACT RANK
                  </span>
                  <Crosshair className="w-6 h-6 text-[#C5A059]" />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-condensed uppercase text-2xl sm:text-3xl font-bold tracking-[0.12em] text-[#E5DEC9]">
                      VALORANT
                    </h3>

                    <div className="mt-5">
                      <div className="font-display-serif font-black text-5xl sm:text-7xl text-[#F3EFE6] tracking-tight drop-shadow-[0_0_20px_rgba(197,160,89,0.35)]">
                        GOLD 1
                      </div>
                    </div>
                  </div>

                  {/* Custom Gold 1 Rank Emblem */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="shrink-0"
                  >
                    <ValorantGoldEmblem />
                  </motion.div>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-[#F3EFE6]/10 flex items-center justify-between font-mono-tape text-xs text-[#E5DEC9]/70">
                  <span>RIOT ID: ANGGA KAKAP</span>
                  <span className="px-2.5 py-0.5 bg-[#C5A059]/20 border border-[#C5A059]/50 text-[#C5A059]">
                    RANKED TIER
                  </span>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. SOCIAL LINKS — FIND ME ONLINE
      ===================================================================== */}
      <section
        id="socials"
        className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-16 bg-[#071426]/55 text-[#F3EFE6] border-b border-[#F3EFE6]/20"
      >
        <div className="max-w-6xl mx-auto">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="font-mono-tape text-xs uppercase tracking-[0.25em] text-[#A9C8F5] block mb-3">
                  05 // CONNECTIONS &amp; HANDLES
                </span>
                <h2 className="font-display-serif font-black uppercase text-4xl sm:text-6xl leading-[0.98] tracking-tight !text-[#FFFFFF] drop-shadow-[0_3px_20px_rgba(0,0,0,0.95)]">
                  FIND ME SOMEWHERE ON THE INTERNET.
                </h2>
              </div>
            </div>
          </EditorialReveal>

          {/* Three Large Minimalist Vintage-Inspired Interactive Social Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
            {/* 1. STEAM */}
            <EditorialReveal delay={100}>
              <a
                href={config.steamUrl.startsWith('[INSERT') ? '#socials' : config.steamUrl}
                target={config.steamUrl.startsWith('[INSERT') ? undefined : '_blank'}
                rel="noopener noreferrer"
                onClick={(e) => handleExternalSocialClick(e, config.steamUrl, 'Steam')}
                className="group block h-full bg-[#081A32]/95 text-[#F4F8FF] border-2 border-[#78AFFF]/65 p-7 sm:p-8 shadow-[8px_8px_0px_#142D50] hover:bg-[#12315A] hover:text-white hover:border-[#C5A059] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 border-2 border-current flex items-center justify-center group-hover:border-[#C5A059] group-hover:text-[#C5A059] transition-colors">
                    <SteamIcon className="w-7 h-7" />
                  </div>
                  <ExternalLink className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <span className="font-mono-tape text-[11px] uppercase tracking-[0.22em] opacity-70 block mb-1">
                  PLATFORM 01 // ALIAS: CAT
                </span>
                <h3 className="font-display-serif font-black text-3xl tracking-tight mb-3">
                  STEAM
                </h3>
                <p className="font-mono-tape text-xs break-all opacity-80 group-hover:text-[#C5A059] transition-colors">
                  {config.steamUrl}
                </p>
              </a>
            </EditorialReveal>

            {/* 2. ROBLOX */}
            <EditorialReveal delay={220}>
              <a
                href={config.robloxUrl.startsWith('[INSERT') ? '#socials' : config.robloxUrl}
                target={config.robloxUrl.startsWith('[INSERT') ? undefined : '_blank'}
                rel="noopener noreferrer"
                onClick={(e) => handleExternalSocialClick(e, config.robloxUrl, 'Roblox')}
                className="group block h-full bg-[#081A32]/95 text-[#F4F8FF] border-2 border-[#78AFFF]/65 p-7 sm:p-8 shadow-[8px_8px_0px_#142D50] hover:bg-[#12315A] hover:text-white hover:border-[#C5A059] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 border-2 border-current flex items-center justify-center group-hover:border-[#C5A059] group-hover:text-[#C5A059] transition-colors">
                    <RobloxIcon className="w-7 h-7" />
                  </div>
                  <ExternalLink className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <span className="font-mono-tape text-[11px] uppercase tracking-[0.22em] opacity-70 block mb-1">
                  PLATFORM 02 // KOPLO909 &amp; GENTLY
                </span>
                <h3 className="font-display-serif font-black text-3xl tracking-tight mb-3">
                  ROBLOX
                </h3>
                <p className="font-mono-tape text-xs break-all opacity-80 group-hover:text-[#C5A059] transition-colors">
                  {config.robloxUrl}
                </p>
              </a>
            </EditorialReveal>

            {/* 3. DISCORD */}
            <EditorialReveal delay={340}>
              <div className="group h-full bg-[#081A32]/95 text-[#F4F8FF] border-2 border-[#78AFFF]/65 p-7 sm:p-8 shadow-[8px_8px_0px_#142D50] hover:bg-[#12315A] hover:text-white hover:border-[#C5A059] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 border-2 border-current flex items-center justify-center group-hover:border-[#C5A059] group-hover:text-[#C5A059] transition-colors">
                      <DiscordIcon className="w-7 h-7" />
                    </div>
                    <a
                      href={config.discordUrl.startsWith('[INSERT') ? '#socials' : config.discordUrl}
                      target={config.discordUrl.startsWith('[INSERT') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      onClick={(e) => handleExternalSocialClick(e, config.discordUrl, 'Discord')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-current text-xs font-mono-tape uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#111C15] hover:border-[#C5A059] transition-colors"
                    >
                      <span>Open Link</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <span className="font-mono-tape text-[11px] uppercase tracking-[0.22em] opacity-70 block mb-1">
                    PLATFORM 03 // VOICE &amp; CHAT
                  </span>
                  <h3 className="font-display-serif font-black text-3xl tracking-tight mb-3">
                    DISCORD
                  </h3>

                  {/* Separate Username Display + Copy Button */}
                  <div className="mt-3 p-2.5 bg-[#061326] text-[#F4F8FF] group-hover:bg-[#061326] border border-[#78AFFF]/35 group-hover:border-[#C5A059]/60 flex items-center justify-between gap-2 transition-colors">
                    <div className="min-w-0">
                      <span className="block font-mono-tape text-[9px] uppercase tracking-widest text-[#A9C8F5] opacity-100">
                        USERNAME
                      </span>
                      <span className="block font-mono-tape text-xs font-bold truncate text-[#FFFFFF] group-hover:text-[#C5A059]">
                        {config.discordUsername}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyDiscord}
                      className="p-2 border border-current/30 hover:bg-[#C5A059] hover:text-[#111C15] transition-colors shrink-0"
                      title="Copy Discord Username"
                    >
                      {copiedDiscord ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <a
                  href={config.discordUrl.startsWith('[INSERT') ? '#socials' : config.discordUrl}
                  target={config.discordUrl.startsWith('[INSERT') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  onClick={(e) => handleExternalSocialClick(e, config.discordUrl, 'Discord')}
                  className="mt-4 block font-mono-tape text-[11px] break-all opacity-75 hover:underline group-hover:text-[#E5DEC9]"
                >
                  {config.discordUrl}
                </a>
              </div>
            </EditorialReveal>

            {/* 4. INSTAGRAM */}
            <EditorialReveal delay={460}>
              <a
                href="https://www.instagram.com/fr_h4nnn/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleExternalSocialClick(e, 'https://www.instagram.com/fr_h4nnn/', 'Instagram')}
                className="group block h-full bg-[#081A32]/95 text-[#F4F8FF] border-2 border-[#78AFFF]/65 p-7 sm:p-8 shadow-[8px_8px_0px_#142D50] hover:bg-[#12315A] hover:text-white hover:border-[#C5A059] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 border-2 border-current flex items-center justify-center group-hover:border-[#C5A059] group-hover:text-[#C5A059] transition-colors">
                    <Instagram className="w-7 h-7" />
                  </div>
                  <ExternalLink className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <span className="font-mono-tape text-[11px] uppercase tracking-[0.22em] opacity-70 block mb-1">
                  PLATFORM 04 // PHOTO &amp; LIFE
                </span>
                <h3 className="font-display-serif font-black text-3xl tracking-tight mb-3">
                  INSTAGRAM
                </h3>
                <p className="font-mono-tape text-xs break-all opacity-80 group-hover:text-[#C5A059] transition-colors">
                  @fr_h4nnn
                </p>
              </a>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. FOOTER — END OF THE JOURNEY
      ===================================================================== */}
      <footer className="relative bg-[#0B120E] text-[#F3EFE6] pt-24 pb-36 sm:pb-28 px-4 sm:px-8 lg:px-16 overflow-hidden">
        {/* Subtle Oasis-inspired Union Jack & Vinyl Groove Watermark */}
        <div
          className="absolute right-[-6%] bottom-[-10%] w-[420px] h-[420px] opacity-[0.06] pointer-events-none"
          aria-hidden="true"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle cx="100" cy="100" r="95" fill="none" stroke="#F3EFE6" strokeWidth="2" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="#F3EFE6" strokeWidth="1.5" />
            <line x1="5" y1="100" x2="195" y2="100" stroke="#F3EFE6" strokeWidth="6" />
            <line x1="100" y1="5" x2="100" y2="195" stroke="#F3EFE6" strokeWidth="6" />
            <line x1="30" y1="30" x2="170" y2="170" stroke="#F3EFE6" strokeWidth="4" />
            <line x1="170" y1="30" x2="30" y2="170" stroke="#F3EFE6" strokeWidth="4" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <EditorialReveal>
            <div className="border-b border-[#F3EFE6]/15 pb-14 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-10">
              <div>
                <span className="font-mono-tape text-xs uppercase tracking-[0.26em] text-[#C5A059] block mb-4">
                  SIDE B — OUTRO // END OF RECORD
                </span>
                <h2 className="font-display-serif font-black uppercase text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#F3EFE6]">
                  THANKS FOR STOPPING BY.
                </h2>
                <p className="font-display-serif italic font-bold text-3xl sm:text-5xl text-[#C5A059] mt-4 tracking-tight">
                  Whatever.
                </p>
              </div>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="self-start md:self-end px-6 py-3.5 bg-[#F3EFE6] text-[#111C15] hover:bg-[#C5A059] font-mono-tape font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-2.5 transition-all shadow-[5px_5px_0px_rgba(197,160,89,0.4)]"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </EditorialReveal>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono-tape text-xs text-[#E5DEC9]/70">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={config.steamUrl.startsWith('[INSERT') ? '#socials' : config.steamUrl}
                target={config.steamUrl.startsWith('[INSERT') ? undefined : '_blank'}
                rel="noopener noreferrer"
                onClick={(e) => handleExternalSocialClick(e, config.steamUrl, 'Steam')}
                className="hover:text-[#C5A059] transition-colors uppercase tracking-wider"
              >
                STEAM
              </a>
              <a
                href={config.robloxUrl.startsWith('[INSERT') ? '#socials' : config.robloxUrl}
                target={config.robloxUrl.startsWith('[INSERT') ? undefined : '_blank'}
                rel="noopener noreferrer"
                onClick={(e) => handleExternalSocialClick(e, config.robloxUrl, 'Roblox')}
                className="hover:text-[#C5A059] transition-colors uppercase tracking-wider"
              >
                ROBLOX
              </a>
              <a
                href={config.discordUrl.startsWith('[INSERT') ? '#socials' : config.discordUrl}
                target={config.discordUrl.startsWith('[INSERT') ? undefined : '_blank'}
                rel="noopener noreferrer"
                onClick={(e) => handleExternalSocialClick(e, config.discordUrl, 'Discord')}
                className="hover:text-[#C5A059] transition-colors uppercase tracking-wider"
              >
                DISCORD ({config.discordUsername})
              </a>
              <a
                href="https://www.instagram.com/fr_h4nnn/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C5A059] transition-colors uppercase tracking-wider"
              >
                INSTAGRAM
              </a>
            </div>

            <p className="tracking-wider">
              © 2026 ANGGA. INSPIRED BY 1990S BRITPOP &amp; OASIS.
            </p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          5. FLOATING MUSIC PLAYER — OASIS (Persistent Vintage Walkman / Deck)
      ===================================================================== */}
      <aside
        aria-label="Oasis Vintage Soundtrack Player"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)] sm:w-[375px] bg-[#142019]/95 backdrop-blur-md border-2 border-[#C5A059] text-[#F3EFE6] shadow-[8px_8px_0px_#080D0A] transition-all duration-300"
      >
        {/* Top Cassette Deck Header Bar */}
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#0D1610] border-b border-[#C5A059]/35">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isPlaying ? 'bg-[#C5A059] animate-ping' : 'bg-[#6E5D4F]'
              }`}
            />
            <span className="font-mono-tape text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold">
              {isPlaying ? 'NOW SPINNING' : 'PAUSED // STANDBY'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Animated Equalizer when playing */}
            <div className="flex items-end gap-0.5 h-3.5 w-5" aria-hidden="true">
              <span
                className={`w-1 bg-[#C5A059] transition-all ${
                  isPlaying ? 'eq-bar-1' : 'h-[20%] opacity-40'
                }`}
              />
              <span
                className={`w-1 bg-[#F3EFE6] transition-all ${
                  isPlaying ? 'eq-bar-2' : 'h-[35%] opacity-40'
                }`}
              />
              <span
                className={`w-1 bg-[#C5A059] transition-all ${
                  isPlaying ? 'eq-bar-3' : 'h-[15%] opacity-40'
                }`}
              />
              <span
                className={`w-1 bg-[#F3EFE6] transition-all ${
                  isPlaying ? 'eq-bar-4' : 'h-[25%] opacity-40'
                }`}
              />
            </div>

            <button
              onClick={() =>
                setPlayerPrefs((prev) => ({ ...prev, minimized: !prev.minimized }))
              }
              className="font-mono-tape text-[10px] uppercase px-1.5 py-0.5 border border-[#F3EFE6]/25 hover:border-[#C5A059] text-[#E5DEC9]"
              title={playerPrefs.minimized ? 'Expand Player' : 'Minimize Player'}
            >
              {playerPrefs.minimized ? 'EXPAND' : 'HIDE'}
            </button>
          </div>
        </div>

        {/* Persistent native MP3 audio element; playback continues when the player is minimized. */}
        <audio
          ref={audioRef}
          key={currentTrack.id}
          src={currentTrack.src}
          preload="auto"
          autoPlay
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            // Continue to the next track automatically; wrap to the first track
            // after the final song so the playlist keeps playing.
            setPlayerPrefs((prev) => ({
              ...prev,
              trackIndex: (prev.trackIndex + 1) % audioEngineRef.current.tracks.length,
            }));
            setIsPlaying(true);
          }}
          onError={() => {
            setIsPlaying(false);
            showToast(`MP3 file not found: ${currentTrack.src}`);
          }}
        />

        {/* Main Player Body */}
        {!playerPrefs.minimized ? (
          <div className="p-4 space-y-3.5">
            {/* Song Title, Artist & Spinning Vinyl Disc */}
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-full bg-[#0B120E] border-2 border-[#C5A059] flex items-center justify-center shrink-0 relative ${
                  isPlaying ? 'animate-vinyl-spin' : ''
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-[#C5A059] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0B120E]" />
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display-serif font-bold text-base sm:text-lg text-[#F3EFE6] truncate">
                  {currentTrack.title}
                </p>
                <p className="font-mono-tape text-xs text-[#C5A059] truncate">
                  {currentTrack.artist} • {currentTrack.catalog}
                </p>
                <p className="font-mono-tape text-[10px] text-[#E5DEC9]/60 truncate">
                  {currentTrack.album}
                </p>
              </div>
            </div>

            {/* Oasis Track Switcher */}
            <div className="grid grid-cols-2 gap-1.5 bg-[#0D1610] p-1 border border-[#F3EFE6]/10">
              {audioEngineRef.current.tracks.map((tr, idx) => (
                <button
                  key={tr.id}
                  onClick={() => handleSelectTrack(idx)}
                  className={`px-2 py-1 font-mono-tape text-[10px] truncate transition-colors ${
                    playerPrefs.trackIndex === idx
                      ? 'bg-[#C5A059] text-[#111C15] font-bold'
                      : 'text-[#E5DEC9]/70 hover:text-[#F3EFE6]'
                  }`}
                >
                  0{idx + 1}. {tr.title}
                </button>
              ))}
            </div>



            {/* Dedicated PLAY MUSIC & PAUSE / STOP MUSIC Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePlayMusic}
                disabled={isPlaying}
                className={`flex-1 py-2 px-3 font-mono-tape text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                  isPlaying
                    ? 'bg-[#C5A059]/25 text-[#C5A059] border border-[#C5A059]/40 cursor-default'
                    : 'bg-[#F3EFE6] text-[#111C15] hover:bg-[#C5A059]'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>PLAY MUSIC</span>
              </button>

              <button
                onClick={handlePauseMusic}
                disabled={!isPlaying}
                className="py-2 px-2.5 border border-[#F3EFE6]/30 hover:border-[#C5A059] disabled:opacity-40 font-mono-tape text-[11px] uppercase flex items-center gap-1 transition-colors"
                title="Pause Music"
              >
                <Pause className="w-3.5 h-3.5" />
                <span>PAUSE</span>
              </button>

              <button
                onClick={handleStopMusic}
                className="py-2 px-2.5 border border-[#F3EFE6]/30 hover:border-[#C5A059] font-mono-tape text-[11px] uppercase flex items-center gap-1 transition-colors"
                title="Stop Music"
              >
                <Square className="w-3.5 h-3.5" />
                <span>STOP</span>
              </button>
            </div>

            {/* Volume Control & Official Oasis Source Links */}
            <div className="pt-2 border-t border-[#F3EFE6]/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1">
                <button
                  onClick={toggleMute}
                  className="text-[#E5DEC9] hover:text-[#C5A059]"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted || playerPrefs.volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-[#C5A059]" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.02"
                  value={isMuted ? 0 : playerPrefs.volume}
                  onChange={handleVolumeChange}
                  aria-label="Music Volume"
                  className="w-full accent-[#C5A059] h-1 bg-[#0D1610] cursor-pointer"
                />
              </div>

              <span className="font-mono-tape text-[10px] text-[#E5DEC9]/60" title={currentTrack.src}>
                MP3 // LOCAL FILE
              </span>
            </div>
          </div>
        ) : (
          /* Minimized Compact Bar */
          <div className="px-3.5 py-2 flex items-center justify-between gap-3">
            <span className="font-mono-tape text-xs truncate text-[#F3EFE6]">
              {currentTrack.title} — {currentTrack.artist}
            </span>
            <button
              onClick={isPlaying ? handlePauseMusic : handlePlayMusic}
              className="px-2.5 py-1 bg-[#C5A059] text-[#111C15] font-mono-tape text-[10px] font-bold uppercase shrink-0"
            >
              {isPlaying ? 'PAUSE' : 'PLAY'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}