import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, ArrowLeft, Play, Pause } from "lucide-react";

const VideoHero = () => {
  const { t, isRTL, language } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const isAr = language === "ar";

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [letterboxOpen, setLetterboxOpen] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  // ========== CINEMATIC LETTERBOX ==========
  useEffect(() => {
    const timer = setTimeout(() => setLetterboxOpen(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // ========== GOLD PARTICLES CANVAS ==========
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number; y: number; size: number;
      speedX: number; speedY: number; opacity: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Mouse repulsion
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p.x -= dx * 0.01;
          p.y -= dy * 0.01;
        }

        if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          p.x = Math.random() * canvas.width;
          p.y = Math.random() * canvas.height;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.fill();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // ========== MOUSE TRACKING ==========
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  // ========== VIDEO CONTROLS ==========
  const toggleVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  // ========== SECTION DOTS ==========
  const sections = isAr
    ? ["الرئيسية", "عن العيادة", "خدماتنا", "الأطباء", "تواصل"]
    : ["Home", "About", "Services", "Doctors", "Contact"];

  const [activeSection, setActiveSection] = useState(0);

  // ========== ANIMATION VARIANTS ==========
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const lineVariants = {
    hidden: { height: 0 },
    visible: {
      height: 200,
      transition: { duration: 1.5, ease: "easeOut", delay: 1 },
    },
  };

  const dotVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, delay: 2.5 },
    },
  };

  const letterboxVariants = {
    closed: { height: 60 },
    open: { height: 40 },
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* ===== VIDEO BACKGROUND ===== */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-80"
        poster="/video-poster.jpg"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/videos/video1.MP4" type="video/mp4" />
      </video>

      {/* ===== CINEMATIC OVERLAYS ===== */}
      {/* Vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Film Grain */}
      <div
        className="absolute inset-0 z-[3] pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Letterbox Bars */}
      <motion.div
        initial="closed"
        animate={letterboxOpen ? "open" : "closed"}
        variants={letterboxVariants}
        transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
        className="absolute top-0 left-0 right-0 bg-black z-[4]"
      />
      <motion.div
        initial="closed"
        animate={letterboxOpen ? "open" : "closed"}
        variants={letterboxVariants}
        transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
        className="absolute bottom-0 left-0 right-0 bg-black z-[4]"
      />

      {/* Gold Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[5] pointer-events-none"
      />

      {/* ===== DECORATIVE ELEMENTS ===== */}
      {/* Corner Frames */}
      <div className="absolute top-8 left-8 w-10 h-10 border-t border-l border-[#d4af37]/30 z-[11] pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-10 h-10 border-b border-r border-[#d4af37]/30 z-[11] pointer-events-none hidden md:block" />

      {/* Side Gold Line */}
      <motion.div
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        className="absolute left-10 top-1/2 -translate-y-1/2 w-px bg-gradient-to-b from-transparent via-[#d4af37] to-transparent z-[6] hidden md:block"
      />
      <motion.div
        variants={dotVariants}
        initial="hidden"
        animate="visible"
        className="absolute left-[34px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.6)] z-[6] hidden md:block"
      />

      {/* ===== PLAY OVERLAY ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isPlaying ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className={`absolute inset-0 z-[7] flex items-center justify-center bg-black/40 ${
          isPlaying ? "pointer-events-none" : "pointer-events-auto cursor-pointer"
        }`}
        onClick={toggleVideo}
      >
        <div className="w-20 h-20 rounded-full border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37] bg-black/30 backdrop-blur-md hover:border-[#d4af37] hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:scale-110 transition-all duration-500">
          <Play className="w-8 h-8 ml-1" />
        </div>
      </motion.div>

      {/* ===== MAIN CONTENT - ASYMMETRIC EDITORIAL ===== */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 h-full flex items-center px-6 md:px-[8%]"
        style={{ justifyContent: isRTL ? "flex-end" : "flex-start" }}
      >
        <motion.div
          className="max-w-[680px]"
          style={{
            transform: `translate(${(mouseRef.current.x / window.innerWidth - 0.5) * 10}px, ${(mouseRef.current.y / window.innerHeight - 0.5) * 10}px)`,
            transition: "transform 0.3s ease-out",
          }}
        >
          {/* Glass Panel */}
          <div className="relative bg-black/30 backdrop-blur-2xl border border-[#d4af37]/15 rounded-3xl p-8 md:p-12 overflow-hidden">
            {/* Animated Border Glow */}
            <div
              className="absolute -inset-px rounded-3xl opacity-0 animate-[fadeIn_3s_ease_forwards_1.5s]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(212,175,55,0.3), transparent 40%, transparent 60%, rgba(212,175,55,0.2))",
                zIndex: -1,
              }}
            />

            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px bg-gradient-to-r from-[#d4af37] to-transparent" />
              <span className="text-xs tracking-[6px] uppercase text-[#d4af37] font-medium">
                Citrine Clinic
              </span>
            </motion.div>

            {/* Title - Cinematic Typography */}
            <motion.h1
              variants={itemVariants}
              className="font-serif leading-[1.1] mb-2"
            >
              <span className="block text-4xl md:text-5xl lg:text-6xl font-light text-white">
                {isAr ? "جمالكِ" : "Your Beauty"}
              </span>
              <span className="block text-4xl md:text-5xl lg:text-6xl font-bold mt-1 bg-gradient-to-r from-[#d4af37] via-[#f4e5c2] to-[#d4af37] bg-[length:200%_auto] bg-clip-text text-transparent animate-[shine_3s_linear_infinite]">
                {isAr ? "بداية جديدة" : "A New Beginning"}
              </span>
              <span className="block text-3xl md:text-4xl lg:text-5xl font-light italic text-white/80 mt-1">
                {isAr ? "لثقتكِ" : "For Your Confidence"}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-white/50 leading-relaxed max-w-md mt-6 mb-8 font-light"
            >
              {isAr
                ? "نقدم لكِ تجربة فاخرة في عالم التجميل والعناية بالبشرة، حيث يلتقي الإبداع مع الخبرة ليمنحكِ إطلالة تليق بجمالكِ"
                : "We offer you a luxurious experience in the world of beauty and skincare, where creativity meets expertise"}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Link
                to="/contact-us"
                className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full overflow-hidden transition-all duration-500 hover:-translate-y-0.5"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))",
                  border: "1px solid rgba(212,175,55,0.4)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/20 to-[#d4af37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 text-sm font-medium tracking-[2px] uppercase text-[#f4e5c2]">
                  {t.hero.cta}
                </span>
                <ArrowIcon className="relative z-10 w-4 h-4 text-[#f4e5c2] transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center px-8 py-3.5 rounded-full text-sm text-white/60 tracking-[1px] border border-white/10 bg-white/[0.03] backdrop-blur-md hover:border-white/30 hover:bg-white/[0.08] hover:text-white transition-all duration-400"
              >
                {t.hero.ctaSecondary}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* ===== SECTION INDICATORS (Right Side) ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-5 hidden lg:flex"
      >
        {sections.map((section, i) => (
          <button
            key={i}
            onClick={() => setActiveSection(i)}
            className="group relative w-1.5 h-1.5 rounded-full transition-all duration-400"
            style={{
              background:
                i === activeSection
                  ? "#d4af37"
                  : "rgba(255,255,255,0.2)",
              boxShadow:
                i === activeSection
                  ? "0 0 10px rgba(212,175,55,0.5)"
                  : "none",
              transform: i === activeSection ? "scale(1.5)" : "scale(1)",
            }}
          >
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[0.65rem] tracking-[2px] uppercase text-white/40 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:right-6">
              {section}
            </span>
          </button>
        ))}
      </motion.div>

      {/* ===== SCROLL INDICATOR ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute right-8 bottom-12 z-10 flex flex-col items-center gap-3 hidden md:flex"
      >
        <span className="text-[0.65rem] tracking-[4px] uppercase text-white/30 [writing-mode:vertical-lr]">
          SCROLL
        </span>
        <div className="relative w-px h-14 overflow-hidden bg-gradient-to-b from-[#d4af37] to-transparent">
          <motion.div
            animate={{ top: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute left-0 w-full h-full bg-gradient-to-b from-transparent via-[#d4af37] to-transparent"
          />
        </div>
      </motion.div>

      {/* ===== BOTTOM GRADIENT (for content transition) ===== */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[2] pointer-events-none" />
    </section>
  );
};

export default VideoHero;