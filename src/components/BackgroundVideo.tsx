import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Video, 
  VideoOff, 
  Image as ImageIcon,
  Settings, 
  RefreshCw, 
  ExternalLink, 
  Check, 
  HelpCircle,
  Play,
  Database,
  Cpu,
  Layers,
  Sparkles,
  Wind,
  Film,
  Sliders,
  Tv
} from "lucide-react";
// @ts-ignore
import flyingHeroBg from "../assets/images/flying_hero_clouds_bg_1783175271888.jpg";
// @ts-ignore
import ironmanHeroBg from "../assets/images/hightech_armored_hero_bg_1783175690434.jpg";

interface Preset {
  id: string;
  name: string;
  url: string;
  description: string;
  icon: React.ReactNode;
}

interface FilterPreset {
  id: string;
  name: string;
  filter: string;
  overlayBlend: string;
  overlayColor: string;
  description: string;
  accentColor: string;
}

export const BackgroundVideo: React.FC = () => {
  // Original backdrop presets
  const videoPresets: Preset[] = [
    {
      id: "plexus",
      name: "AI Plexus Network",
      url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-digital-technology-network-background-loop-41883-large.mp4",
      description: "Abstract digital neural connections & moving nodes",
      icon: <Cpu className="w-4 h-4 text-cyan-400" />
    },
    {
      id: "code",
      name: "Digital Code Stream",
      url: "https://assets.mixkit.co/videos/preview/mixkit-cyber-security-system-with-digital-code-loop-41926-large.mp4",
      description: "Looping streams of active cyber matrix binary data",
      icon: <Database className="w-4 h-4 text-purple-400" />
    },
    {
      id: "grid",
      name: "Cybernetic Grid Wave",
      url: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-glowing-lines-41935-large.mp4",
      description: "Glowing neon horizon with modern technical waves",
      icon: <Layers className="w-4 h-4 text-blue-400" />
    },
    {
      id: "nebula",
      name: "Deep Space Particles",
      url: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1611-large.mp4",
      description: "Slow-drifting ambient cosmic stars and particles",
      icon: <ExternalLink className="w-4 h-4 text-emerald-400" />
    }
  ];

  const imagePresets: Preset[] = [
    {
      id: "ironman_hero",
      name: "Iron Man Cinematic",
      url: ironmanHeroBg,
      description: "Cinematic low-angle shot of Iron Man flying upward with glowing chest core",
      icon: <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
    },
    {
      id: "flying_hero",
      name: "Flying Avenger",
      url: flyingHeroBg,
      description: "Sleek red and gold flying hero diving through cinematic clouds",
      icon: <Sparkles className="w-4 h-4 text-red-400" />
    }
  ];

  // Ultra 4K Post-Processing Filters
  const filterPresets: FilterPreset[] = [
    {
      id: "cyberpunk",
      name: "4K Cyberpunk Neon",
      filter: "brightness(1.18) contrast(1.22) saturate(1.6) hue-rotate(-8deg)",
      overlayBlend: "color-dodge",
      overlayColor: "linear-gradient(135deg, rgba(236, 72, 153, 0.15), rgba(6, 182, 212, 0.12))",
      description: "Ultra contrast neon injection with high color accuracy",
      accentColor: "#ec4899"
    },
    {
      id: "solar",
      name: "4K Solar Flare",
      filter: "brightness(1.22) contrast(1.15) saturate(1.4) sepia(0.08) hue-rotate(12deg)",
      overlayBlend: "screen",
      overlayColor: "linear-gradient(to top, rgba(245, 158, 11, 0.18), rgba(239, 68, 68, 0.08))",
      description: "Intense thermonuclear fusion aura with fiery solar flare",
      accentColor: "#f59e0b"
    },
    {
      id: "quantum",
      name: "4K Quantum Ion",
      filter: "brightness(1.1) contrast(1.25) saturate(1.5) hue-rotate(185deg)",
      overlayBlend: "overlay",
      overlayColor: "linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(59, 130, 246, 0.1))",
      description: "Electric electric cobalt field and quantum light leeks",
      accentColor: "#06b6d4"
    },
    {
      id: "classic",
      name: "4K Original Cinema",
      filter: "brightness(1.15) contrast(1.1) saturate(1.05)",
      overlayBlend: "normal",
      overlayColor: "transparent",
      description: "Original cinematic tone mapped directly for high range monitors",
      accentColor: "#3b82f6"
    },
    {
      id: "mono_dev",
      name: "4K Stark Developer",
      filter: "brightness(1.2) contrast(1.35) grayscale(0.85) saturate(0.25)",
      overlayBlend: "luminosity",
      overlayColor: "rgba(9, 9, 11, 0.4)",
      description: "Hyper stark high-contrast hardware terminal look",
      accentColor: "#a1a1aa"
    }
  ];

  // Core Engine Settings state
  const [bgMode, setBgMode] = useState<"image" | "video">("image");
  const [enabled, setEnabled] = useState<boolean>(true);
  const [flyingEffects, setFlyingEffects] = useState<boolean>(true);
  
  // Custom 4K Advanced Engine state
  const [activeFilterId, setActiveFilterId] = useState<string>("cyberpunk");
  const [particleStyle, setParticleStyle] = useState<"cyan" | "amber" | "starlight" | "none">("cyan");
  const [cinemaLetterbox, setCinemaLetterbox] = useState<boolean>(false);
  const [lensFlare, setLensFlare] = useState<boolean>(true);
  
  // Video settings state
  const [videoUrl, setVideoUrl] = useState<string>(videoPresets[0].url);
  const [activeVideoPreset, setActiveVideoPreset] = useState<string>("plexus");
  
  // Image settings state
  const [imageUrl, setImageUrl] = useState<string>(ironmanHeroBg);
  const [activeImagePreset, setActiveImagePreset] = useState<string>("ironman_hero");

  const [opacity, setOpacity] = useState<number>(0.75); // high default opacity for premium visibility
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [customUrl, setCustomUrl] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Dynamic Scroll Position and Velocity Tracking
  const [scrollY, setScrollY] = useState<number>(0);
  const [scrollVelocity, setScrollVelocity] = useState<number>(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timeoutId: any;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = Math.abs(currentScrollY - lastScrollY);
      setScrollY(currentScrollY);
      setScrollVelocity(Math.min(diff * 2.2, 120));
      lastScrollY = currentScrollY;

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setScrollVelocity(0);
      }, 150);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeoutId);
    };
  }, []);

  // Generate ultra-high performance stable random speed streaks for flight animation
  const windStreaks = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: 0.3 + Math.random() * 0.7,
      delay: Math.random() * 1.8,
      height: 120 + Math.random() * 260,
      width: 0.8 + Math.random() * 1.2,
      opacity: 0.12 + Math.random() * 0.38,
      color: Math.random() > 0.4 ? "rgba(34, 211, 238, 0.4)" : "rgba(255, 255, 255, 0.3)"
    }));
  }, []);

  // Generate gorgeous floating space nano-particles for 4K backdrop environment
  const nanoParticles = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => {
      const scale = 0.5 + Math.random() * 1.5;
      return {
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: scale * 3,
        duration: 4 + Math.random() * 8,
        delay: Math.random() * -5,
        driftX: (Math.random() - 0.5) * 60,
        driftY: -80 - Math.random() * 140, // Floating upwards naturally
        flickerDuration: 1.2 + Math.random() * 2,
      };
    });
  }, []);

  // Load configuration from localStorage on mount
  useEffect(() => {
    try {
      const storedMode = localStorage.getItem("bg_mode");
      const storedEnabled = localStorage.getItem("bg_enabled");
      const storedFlyingEffects = localStorage.getItem("bg_flying_effects");
      const storedVideoUrl = localStorage.getItem("bg_video_url");
      const storedImageUrl = localStorage.getItem("bg_image_url");
      const storedOpacity = localStorage.getItem("bg_opacity");
      const storedVideoPreset = localStorage.getItem("bg_video_preset");
      const storedImagePreset = localStorage.getItem("bg_image_preset");
      const storedFilter = localStorage.getItem("bg_4k_filter");
      const storedParticle = localStorage.getItem("bg_4k_particle");
      const storedLetterbox = localStorage.getItem("bg_4k_letterbox");
      const storedLensFlare = localStorage.getItem("bg_4k_lensflare");

      if (storedMode !== null) setBgMode(storedMode as "image" | "video");
      if (storedEnabled !== null) setEnabled(storedEnabled === "true");
      if (storedFlyingEffects !== null) setFlyingEffects(storedFlyingEffects === "true");
      if (storedVideoUrl !== null) setVideoUrl(storedVideoUrl);
      if (storedImageUrl !== null && storedImageUrl !== "") setImageUrl(storedImageUrl);

      if (storedOpacity !== null) {
        const parsed = parseFloat(storedOpacity);
        setOpacity(parsed < 0.6 ? 0.75 : parsed);
      } else {
        setOpacity(0.75);
      }

      if (storedVideoPreset !== null) setActiveVideoPreset(storedVideoPreset);
      if (storedImagePreset !== null) {
        setActiveImagePreset(storedImagePreset);
      } else {
        setActiveImagePreset("ironman_hero");
      }

      if (storedFilter !== null) setActiveFilterId(storedFilter);
      if (storedParticle !== null) setParticleStyle(storedParticle as any);
      if (storedLetterbox !== null) setCinemaLetterbox(storedLetterbox === "true");
      if (storedLensFlare !== null) setLensFlare(storedLensFlare === "true");
    } catch (e) {
      console.error("Error reading localStorage", e);
    }
  }, []);

  // Save settings helper
  const updateEngineSettings = (
    newMode: "image" | "video",
    newEnabled: boolean,
    newOpacity: number,
    newVideoUrl: string,
    newImageUrl: string,
    newVideoPreset: string,
    newImagePreset: string,
    newFlyingEffects: boolean = flyingEffects,
    newFilter: string = activeFilterId,
    newParticle: "cyan" | "amber" | "starlight" | "none" = particleStyle,
    newLetterbox: boolean = cinemaLetterbox,
    newLensFlare: boolean = lensFlare
  ) => {
    try {
      localStorage.setItem("bg_mode", newMode);
      localStorage.setItem("bg_enabled", String(newEnabled));
      localStorage.setItem("bg_flying_effects", String(newFlyingEffects));
      localStorage.setItem("bg_opacity", String(newOpacity));
      localStorage.setItem("bg_video_url", newVideoUrl);
      localStorage.setItem("bg_image_url", newImageUrl);
      localStorage.setItem("bg_video_preset", newVideoPreset);
      localStorage.setItem("bg_image_preset", newImagePreset);
      localStorage.setItem("bg_4k_filter", newFilter);
      localStorage.setItem("bg_4k_particle", newParticle);
      localStorage.setItem("bg_4k_letterbox", String(newLetterbox));
      localStorage.setItem("bg_4k_lensflare", String(newLensFlare));
    } catch (e) {
      console.error("Error writing localStorage", e);
    }

    setBgMode(newMode);
    setEnabled(newEnabled);
    setFlyingEffects(newFlyingEffects);
    setOpacity(newOpacity);
    setVideoUrl(newVideoUrl);
    setImageUrl(newImageUrl);
    setActiveVideoPreset(newVideoPreset);
    setActiveImagePreset(newImagePreset);
    setActiveFilterId(newFilter);
    setParticleStyle(newParticle);
    setCinemaLetterbox(newLetterbox);
    setLensFlare(newLensFlare);

    // If switching to video, ensure player loads
    if (newMode === "video" && newEnabled && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.log("Autoplay blocked or failed:", err);
      });
    }
  };

  const handleVideoPresetSelect = (preset: Preset) => {
    updateEngineSettings("video", true, opacity, preset.url, imageUrl, preset.id, activeImagePreset);
    setErrorMessage("");
  };

  const handleImagePresetSelect = (preset: Preset) => {
    updateEngineSettings("image", true, opacity, videoUrl, preset.url, activeVideoPreset, preset.id);
    setErrorMessage("");
  };

  const handleCustomUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;

    const trimmedUrl = customUrl.trim();
    if (!trimmedUrl.startsWith("http://") && !trimmedUrl.startsWith("https://")) {
      setErrorMessage("Please enter a valid HTTP/HTTPS URL");
      return;
    }

    if (bgMode === "video") {
      updateEngineSettings("video", true, opacity, trimmedUrl, imageUrl, "custom", activeImagePreset);
    } else {
      updateEngineSettings("image", true, opacity, videoUrl, trimmedUrl, activeVideoPreset, "custom");
    }
    setCustomUrl("");
    setErrorMessage("");
  };

  const handleReset = () => {
    updateEngineSettings(
      "image", 
      true, 
      0.75, 
      videoPresets[0].url, 
      ironmanHeroBg, 
      "plexus", 
      "ironman_hero", 
      true, 
      "cyberpunk", 
      "cyan", 
      false, 
      true
    );
    setCustomUrl("");
    setErrorMessage("");
  };

  // Find active filter details
  const activeFilter = useMemo(() => {
    return filterPresets.find(f => f.id === activeFilterId) || filterPresets[0];
  }, [activeFilterId]);

  // Determine particle styling based on style
  const particleColor = useMemo(() => {
    switch (particleStyle) {
      case "cyan": return "rgba(34, 211, 238, 0.6)";
      case "amber": return "rgba(245, 158, 11, 0.6)";
      case "starlight": return "rgba(255, 255, 255, 0.75)";
      default: return "transparent";
    }
  }, [particleStyle]);

  return (
    <>
      {/* BACKGROUND DISPLAY CANVAS */}
      {enabled && (
        <div 
          className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 select-none transition-all duration-1000"
          style={{ opacity }}
        >
          {/* LAYER 1: 4K HIGH-DYNAMIC-RANGE OVERLAY GRADIENTS (CUSTOM COLOR INJECTIONS & HARDWARE BLEND MODES) */}
          <div 
            className="absolute inset-0 z-25 transition-all duration-700 pointer-events-none mix-blend-mode"
            style={{ 
              background: activeFilter.overlayColor,
              mixBlendMode: activeFilter.overlayBlend as any
            }} 
          />

          {/* Standard Ambient Vignettes & Overlays for cinema contrast */}
          <div className="absolute inset-0 bg-[#020202]/30 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,#020202_95%)] z-10" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,#020202_100%)] z-10" />

          {/* LAYER 1.5: THE CORE BACKGROUND CANVAS WITH FLYING SCROLL-KINETIC SCALE EXPANSIONS */}
          <div 
            className="w-full h-full"
            style={{
              transform: flyingEffects 
                ? "scale(1.05)" 
                : "none",
              transition: "transform 0.4s cubic-bezier(0.15, 0.85, 0.3, 1)",
            }}
          >
            <motion.div 
              className="w-full h-full"
              animate={
                flyingEffects 
                  ? {
                      y: [-6, 6, -6],
                      x: [-3, 3, -3],
                      scale: [1, 1.03, 1],
                    }
                  : {}
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* CONSTANT AMBIENT THRUSTER SHAKE */}
              <motion.div
                className="w-full h-full"
                animate={
                  flyingEffects
                    ? {
                        x: [-0.4, 0.4, -0.4],
                        y: [-0.3, 0.3, -0.3],
                      }
                    : {}
                }
                transition={{
                  duration: 0.11,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {bgMode === "video" ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    style={{ 
                      filter: activeFilter.filter,
                      transition: "filter 0.8s ease-in-out"
                    }}
                    key={videoUrl}
                  >
                    <source src={videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={imageUrl}
                    alt="Ambient Cinematic Backdrop"
                    className="w-full h-full object-cover object-center scale-105"
                    style={{ 
                      filter: activeFilter.filter,
                      transition: "filter 0.8s ease-in-out" 
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          </div>

          {/* LAYER 2: PULSING ARC REACTOR LIGHT FIELDS (COMPOSITED ABOVE THE PHOTO - GENTLE AMBIENT PULSES) */}
          {flyingEffects && bgMode === "image" && activeImagePreset === "ironman_hero" && (
            <div className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
              {/* Giant ambient blue pulse representing repulsor ionization */}
              <motion.div
                className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[100px]"
                style={{
                  width: 600,
                  height: 600,
                  opacity: 0.32,
                }}
                animate={{
                  scale: [0.85, 1.15, 0.85],
                  opacity: [0.3, 0.75, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Crisp heat core glow field */}
              <motion.div
                className="absolute bottom-[2%] left-1/2 -translate-x-1/2 rounded-full bg-cyan-400/25 blur-[45px]"
                style={{
                  width: 180,
                  height: 180,
                }}
                animate={{
                  scale: [0.9, 1.1, 0.9],
                  opacity: [0.4, 0.9, 0.4],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          )}

          {/* LAYER 3: SUPER-SONIC VELOCITY WIND STREAKS (STREAMING DOWNWARDS GENTLY) */}
          {flyingEffects && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
              {windStreaks.map((streak) => (
                <motion.div
                  key={streak.id}
                  className="absolute bg-gradient-to-b from-transparent to-transparent"
                  style={{
                    left: streak.left,
                    width: streak.width,
                    height: streak.height,
                    opacity: streak.opacity,
                    background: `linear-gradient(to bottom, transparent, ${streak.color}, transparent)`,
                    top: -280,
                  }}
                  animate={{
                    y: ["0vh", "130vh"],
                  }}
                  transition={{
                    duration: streak.duration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: streak.delay,
                  }}
                />
              ))}
            </div>
          )}

          {/* LAYER 4: 4K AMBIENT PARTICLE ENGINE (FLOATING GLOW SPARKS IN THE ENVIRONMENT) */}
          {particleStyle !== "none" && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-18">
              {nanoParticles.map((particle) => (
                <motion.div
                  key={particle.id}
                  className="absolute rounded-full"
                  style={{
                    left: particle.left,
                    top: particle.top,
                    width: particle.size,
                    height: particle.size,
                    backgroundColor: particleColor,
                    filter: "blur(0.5px)",
                    boxShadow: `0 0 10px ${particleColor}, 0 0 20px ${particleColor}`,
                  }}
                  animate={{
                    x: [0, particle.driftX],
                    y: [0, particle.driftY],
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{
                    duration: particle.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: particle.delay,
                  }}
                />
              ))}
            </div>
          )}

          {/* LAYER 5: 4K ANAMORPHIC CINEMATIC LENS FLARE (RESPONSIVE HORIZONTAL LASER FLARE FIELD) */}
          {lensFlare && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-25">
              <motion.div 
                className="absolute w-[180%] h-[3px] left-[-40%] transition-all duration-300 bg-gradient-to-r from-transparent via-cyan-400/55 via-blue-500/35 via-transparent"
                style={{
                  top: `${mousePos.y}%`,
                  boxShadow: `0 0 15px rgba(6, 182, 212, 0.45)`,
                  filter: `blur(1.5px)`,
                }}
                animate={{
                  opacity: [0.25, 0.45, 0.25],
                  scaleY: [1, 1.6, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              {/* Flare Halo Core */}
              <div 
                className="absolute w-24 h-24 rounded-full bg-cyan-400/8 blur-[24px] pointer-events-none transition-all duration-300"
                style={{
                  left: `${mousePos.x}%`,
                  top: `${mousePos.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            </div>
          )}
        </div>
      )}

      {/* LAYER 6: 4K CINEMATIC WIDESCREEN LETTERBOX PANELS (REPLICATES SPECTACULAR IMAX VIEWING ANGLE) */}
      <AnimatePresence>
        {cinemaLetterbox && (
          <div className="fixed inset-0 pointer-events-none z-30 flex flex-col justify-between">
            {/* Top Bar */}
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "48px" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full bg-black/95 border-b border-zinc-900/40 relative flex items-center justify-between px-6 font-mono text-[9px] tracking-[0.2em] text-zinc-500 uppercase select-none"
            >
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                <span>REC // UHD 4K MASTER</span>
              </div>
              <div className="hidden sm:block">
                <span>SCENIC ENGINE // ACTIVE CODES: 2160P_HDR10</span>
              </div>
              <div>
                <span>FPS: 23.976</span>
              </div>
            </motion.div>

            {/* Bottom Bar */}
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: "48px" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full bg-black/95 border-t border-zinc-900/40 relative flex items-center justify-between px-6 font-mono text-[9px] tracking-[0.2em] text-zinc-500 uppercase select-none"
            >
              <div>
                <span>BT.2020 WIDE COLOR GAMUT</span>
              </div>
              <div className="hidden sm:block">
                <span>CINEMATIC RENDER: 2.39:1 ANAMORPHIC ASPECT RATIO</span>
              </div>
              <div>
                <span>GAMMA 2.4</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION TRIGGER */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-all border ${
            isOpen 
              ? "bg-gradient-to-r from-blue-600 to-purple-600 border-purple-400 text-white" 
              : "bg-zinc-950/90 border-zinc-800 text-cyan-400 hover:border-cyan-500/50 shadow-cyan-950/20"
          }`}
          title="Customize Ambient Engine Background"
          id="btn-bg-settings"
        >
          {enabled ? (
            <Settings className={`w-5 h-5 ${isOpen ? "animate-spin" : ""}`} style={{ animationDuration: "10s" }} />
          ) : (
            <VideoOff className="w-5 h-5 text-zinc-500" />
          )}
        </motion.button>
      </div>

      {/* CONFIGURATION PANEL SIDEBAR */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-20 right-6 w-80 sm:w-96 bg-zinc-950 border border-zinc-900 rounded-2xl p-5 shadow-2xl shadow-black z-40 max-h-[82vh] overflow-y-auto"
            id="panel-bg-settings"
          >
            <div className="space-y-4">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <span className="font-mono text-xs font-bold tracking-widest text-white uppercase">
                    Ambient Core Engine // Ultra 4K
                  </span>
                </div>
                <button
                  onClick={handleReset}
                  className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Restore Defaults"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Master Control Board toggles */}
              <div className="grid grid-cols-2 gap-2 bg-zinc-900/40 p-1 rounded-lg border border-zinc-900/60 font-mono text-[10px]">
                <button
                  onClick={() => updateEngineSettings("image", enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, activeFilterId, particleStyle, cinemaLetterbox, lensFlare)}
                  className={`py-1.5 rounded transition-all cursor-pointer flex items-center justify-center gap-1.5 font-bold ${
                    bgMode === "image"
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>IMAGE MODE</span>
                </button>
                <button
                  onClick={() => updateEngineSettings("video", enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, activeFilterId, particleStyle, cinemaLetterbox, lensFlare)}
                  className={`py-1.5 rounded transition-all cursor-pointer flex items-center justify-center gap-1.5 font-bold ${
                    bgMode === "video"
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>VIDEO LOOP</span>
                </button>
              </div>

              {/* Kinetic Control center */}
              <div className="grid grid-cols-3 gap-1.5">
                <div className="flex flex-col gap-1 p-2 bg-zinc-900/20 rounded-xl border border-zinc-900/40 font-mono text-[9px]">
                  <span className="text-zinc-500 uppercase tracking-wider text-center">Projection</span>
                  <button
                    onClick={() => updateEngineSettings(bgMode, !enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, activeFilterId, particleStyle, cinemaLetterbox, lensFlare)}
                    className={`w-full py-1 rounded font-bold text-[9px] transition-all cursor-pointer ${
                      enabled
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                        : "bg-zinc-900 text-zinc-500 border border-zinc-850"
                    }`}
                  >
                    {enabled ? "ACTIVE" : "OFFLINE"}
                  </button>
                </div>

                <div className="flex flex-col gap-1 p-2 bg-zinc-900/20 rounded-xl border border-zinc-900/40 font-mono text-[9px]">
                  <span className="text-zinc-500 uppercase tracking-wider text-center">Flight Mode</span>
                  <button
                    onClick={() => {
                      const updatedEffects = !flyingEffects;
                      updateEngineSettings(bgMode, enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, updatedEffects, activeFilterId, particleStyle, cinemaLetterbox, lensFlare);
                    }}
                    className={`w-full py-1 rounded font-bold text-[9px] transition-all cursor-pointer ${
                      flyingEffects
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                        : "bg-zinc-900 text-zinc-500 border border-zinc-850"
                    }`}
                  >
                    {flyingEffects ? "ON STAGE" : "STANDBY"}
                  </button>
                </div>

                <div className="flex flex-col gap-1 p-2 bg-zinc-900/20 rounded-xl border border-zinc-900/40 font-mono text-[9px]">
                  <span className="text-zinc-500 uppercase tracking-wider text-center">IMAX Bars</span>
                  <button
                    onClick={() => {
                      const updatedLetterbox = !cinemaLetterbox;
                      updateEngineSettings(bgMode, enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, activeFilterId, particleStyle, updatedLetterbox, lensFlare);
                    }}
                    className={`w-full py-1 rounded font-bold text-[9px] transition-all cursor-pointer ${
                      cinemaLetterbox
                        ? "bg-purple-500/15 text-purple-400 border border-purple-500/30"
                        : "bg-zinc-900 text-zinc-500 border border-zinc-850"
                    }`}
                  >
                    {cinemaLetterbox ? "MASTER" : "OFF"}
                  </button>
                </div>
              </div>

              {/* Ultra HD Filters Post Processing panel */}
              <div className="space-y-1.5 p-3 bg-zinc-900/30 rounded-xl border border-zinc-900/40">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 uppercase font-semibold">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Ultra-HD Post-Process Filters</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-1.5">
                  {filterPresets.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => updateEngineSettings(bgMode, enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, f.id, particleStyle, cinemaLetterbox, lensFlare)}
                      className={`py-1.5 px-2 rounded-lg text-left font-mono text-[9px] border transition-all cursor-pointer relative ${
                        activeFilterId === f.id
                          ? "bg-zinc-950 border-cyan-500/40 text-white shadow-lg"
                          : "bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span 
                          className="w-1.5 h-1.5 rounded-full" 
                          style={{ backgroundColor: activeFilterId === f.id ? f.accentColor : '#52525b' }} 
                        />
                        <span className="truncate uppercase font-bold">{f.name.replace("4K ", "")}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Particle Generator Theme config */}
              <div className="space-y-1.5 p-3 bg-zinc-900/30 rounded-xl border border-zinc-900/40">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 uppercase font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Nano Sparkle Harvester</span>
                </div>
                <div className="grid grid-cols-4 gap-1 pt-1.5 font-mono text-[8px]">
                  {[
                    { id: "cyan", label: "CYAN ION" },
                    { id: "amber", label: "AMBER" },
                    { id: "starlight", label: "WHITE DUST" },
                    { id: "none", label: "STANDBY" }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => updateEngineSettings(bgMode, enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, activeFilterId, p.id as any, cinemaLetterbox, lensFlare)}
                      className={`py-1 rounded text-center border font-bold cursor-pointer transition-all ${
                        particleStyle === p.id
                          ? "bg-amber-500/10 border-amber-500/40 text-amber-400"
                          : "bg-zinc-950/40 border-zinc-900 text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hardware Lens Flare Toggle */}
              <div className="flex items-center justify-between p-2.5 bg-zinc-900/20 rounded-xl border border-zinc-900/40 font-mono text-[10px]">
                <div className="flex items-center gap-2 text-zinc-400 uppercase">
                  <Tv className="w-4 h-4 text-cyan-400" />
                  <span>Anamorphic Lens Flare</span>
                </div>
                <button
                  onClick={() => {
                    const updatedLensFlare = !lensFlare;
                    updateEngineSettings(bgMode, enabled, opacity, videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, activeFilterId, particleStyle, cinemaLetterbox, updatedLensFlare);
                  }}
                  className={`px-3 py-1 rounded font-bold text-[9px] transition-all cursor-pointer ${
                    lensFlare
                      ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                      : "bg-zinc-900 text-zinc-500 border border-zinc-850"
                  }`}
                >
                  {lensFlare ? "COMPOSITED" : "OFF"}
                </button>
              </div>

              {/* Presets List */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                  Select Projection Preset
                </label>
                <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto pr-1">
                  {bgMode === "image" ? (
                    imagePresets.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => handleImagePresetSelect(preset)}
                        className={`w-full text-left p-2.5 rounded-xl border font-mono text-xs transition-all flex items-center justify-between cursor-pointer ${
                          activeImagePreset === preset.id && enabled
                            ? "bg-gradient-to-r from-blue-950/40 to-cyan-950/40 border-cyan-500/40 text-white"
                            : "bg-zinc-950 hover:bg-zinc-900 border-zinc-900 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-1.5 bg-zinc-950 rounded border border-zinc-900">
                            {preset.icon}
                          </div>
                          <div>
                            <div className="font-semibold text-zinc-200 uppercase text-[10px]">
                              {preset.name}
                            </div>
                            <div className="text-[9px] text-zinc-500 font-sans mt-0.5 line-clamp-1">
                              {preset.description}
                            </div>
                          </div>
                        </div>
                        {activeImagePreset === preset.id && enabled && (
                          <Check className="w-4 h-4 text-cyan-400" />
                        )}
                      </button>
                    ))
                  ) : (
                    videoPresets.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => handleVideoPresetSelect(preset)}
                        className={`w-full text-left p-2.5 rounded-xl border font-mono text-xs transition-all flex items-center justify-between cursor-pointer ${
                          activeVideoPreset === preset.id && enabled
                            ? "bg-gradient-to-r from-blue-950/40 to-cyan-950/40 border-cyan-500/40 text-white"
                            : "bg-zinc-950 hover:bg-zinc-900 border-zinc-900 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-1.5 bg-zinc-950 rounded border border-zinc-900">
                            {preset.icon}
                          </div>
                          <div>
                            <div className="font-semibold text-zinc-200 uppercase text-[10px]">
                              {preset.name}
                            </div>
                            <div className="text-[9px] text-zinc-500 font-sans mt-0.5 line-clamp-1">
                              {preset.description}
                            </div>
                          </div>
                        </div>
                        {activeVideoPreset === preset.id && enabled && (
                          <Check className="w-4 h-4 text-cyan-400" />
                        )}
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Opacity Controller Slider */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 uppercase">
                  <span>Opacity / Density</span>
                  <span className="text-cyan-400 font-bold">{Math.round(opacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.00"
                  step="0.01"
                  value={opacity}
                  onChange={(e) => updateEngineSettings(bgMode, enabled, parseFloat(e.target.value), videoUrl, imageUrl, activeVideoPreset, activeImagePreset, flyingEffects, activeFilterId, particleStyle, cinemaLetterbox, lensFlare)}
                  disabled={!enabled}
                  className="w-full accent-cyan-400 h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
                />
              </div>

              {/* Custom URL Input Panel */}
              <form onSubmit={handleCustomUrlSubmit} className="space-y-1.5 pt-2 border-t border-zinc-900">
                <div className="flex items-center justify-between">
                  <label htmlFor="custom-video-url" className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                    Paste Custom Direct URL
                  </label>
                  <div className="group relative">
                    <HelpCircle className="w-3.5 h-3.5 text-zinc-600 hover:text-zinc-400 cursor-help" />
                    <div className="absolute right-0 bottom-6 w-52 bg-zinc-900 border border-zinc-850 p-2.5 rounded-lg text-[9px] text-zinc-400 font-sans hidden group-hover:block leading-relaxed shadow-xl z-50">
                      Supports direct .mp4/direct image URLs. Paste direct paths to override backgrounds.
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    id="custom-video-url"
                    type="text"
                    placeholder={bgMode === "video" ? "https://example.com/video.mp4" : "https://example.com/image.jpg"}
                    disabled={!enabled}
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    className="flex-grow bg-zinc-950 border border-zinc-900 focus:border-cyan-400 rounded px-3 py-1.5 text-xs text-zinc-200 outline-none font-mono placeholder:text-zinc-800 disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!enabled || !customUrl.trim()}
                    className="px-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 disabled:border-zinc-900 text-zinc-300 hover:text-white transition-all rounded text-xs font-mono uppercase cursor-pointer flex items-center gap-1 shrink-0 disabled:opacity-50"
                  >
                    <Play className="w-3 h-3" />
                    <span>LOAD</span>
                  </button>
                </div>

                {errorMessage && (
                  <p className="text-[9px] text-red-400 font-sans leading-relaxed mt-1 bg-red-950/20 p-2 rounded border border-red-950/40">
                    {errorMessage}
                  </p>
                )}
              </form>

              {/* Footer Notice */}
              <div className="text-[8px] font-mono text-zinc-600 uppercase text-center pt-2">
                SYSTEM CONFIG // AMBIENT ENGINE STATE: {enabled ? `${bgMode.toUpperCase()} PROJECTION` : "HALTED"}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
