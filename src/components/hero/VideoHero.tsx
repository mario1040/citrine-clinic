import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  Sparkles,
} from "lucide-react";

const YOUTUBE_VIDEO_ID = "UXLG0gJMx8k";

const VideoHero = () => {
  const { t, isRTL, language } = useLanguage();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const isAr = language === "ar";

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [isPlaying, setIsPlaying] = useState(true);
  const [letterboxOpen, setLetterboxOpen] =
    useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [isYouTubeReady, setIsYouTubeReady] =
    useState(false);

  /* ============================================================
     YOUTUBE URL
  ============================================================ */

  const youtubeUrl =
    `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}` +
    `?autoplay=1` +
    `&mute=1` +
    `&loop=1` +
    `&playlist=${YOUTUBE_VIDEO_ID}` +
    `&controls=0` +
    `&rel=0` +
    `&modestbranding=1` +
    `&playsinline=1` +
    `&enablejsapi=1` +
    `&iv_load_policy=3` +
    `&disablekb=1`;

  /* ============================================================
     CINEMATIC LETTERBOX
  ============================================================ */

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLetterboxOpen(true);
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  /* ============================================================
     YOUTUBE READY
  ============================================================ */

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsYouTubeReady(true);
      setIsPlaying(true);
    }, 1800);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  /* ============================================================
     PARTICLES
  ============================================================ */

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let animationFrame = 0;

    type Particle = {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      baseOpacity: number;
    };

    let particles: Particle[] = [];

    const createParticles = () => {
      particles = [];

      const amount =
        window.innerWidth < 768 ? 35 : 65;

      for (let i = 0; i < amount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.4,
          speedX: (Math.random() - 0.5) * 0.25,
          speedY: (Math.random() - 0.5) * 0.25,
          opacity: Math.random() * 0.35 + 0.08,
          baseOpacity:
            Math.random() * 0.35 + 0.08,
        });
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      createParticles();
    };

    resize();

    window.addEventListener("resize", resize);

    const animateParticles = () => {
      context.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        const dx =
          mouseRef.current.x - particle.x;

        const dy =
          mouseRef.current.y - particle.y;

        const distance = Math.sqrt(
          dx * dx + dy * dy
        );

        if (distance < 150) {
          particle.x -= dx * 0.008;
          particle.y -= dy * 0.008;
        }

        if (
          particle.x < -10 ||
          particle.x > canvas.width + 10 ||
          particle.y < -10 ||
          particle.y > canvas.height + 10
        ) {
          particle.x =
            Math.random() * canvas.width;

          particle.y =
            Math.random() * canvas.height;
        }

        const pulse =
          0.75 +
          Math.sin(
            performance.now() * 0.001 +
              particle.x
          ) *
            0.25;

        particle.opacity =
          particle.baseOpacity * pulse;

        context.beginPath();

        context.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        context.fillStyle = `rgba(212, 175, 55, ${particle.opacity})`;

        context.fill();
      });

      animationFrame =
        window.requestAnimationFrame(
          animateParticles
        );
    };

    animateParticles();

    return () => {
      window.cancelAnimationFrame(
        animationFrame
      );

      window.removeEventListener(
        "resize",
        resize
      );
    };
  }, []);

  /* ============================================================
     MOUSE TRACKING
  ============================================================ */

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: event.clientX,
        y: event.clientY,
      };
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  /* ============================================================
     YOUTUBE COMMAND
  ============================================================ */

  const sendYouTubeCommand = useCallback(
    (command: "playVideo" | "pauseVideo") => {
      const iframe = iframeRef.current;

      if (!iframe?.contentWindow) return;

      iframe.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: command,
          args: [],
        }),
        "https://www.youtube.com"
      );
    },
    []
  );

  /* ============================================================
     PLAY / PAUSE
  ============================================================ */

  const toggleVideo = useCallback(() => {
    if (!isYouTubeReady) return;

    if (isPlaying) {
      sendYouTubeCommand("pauseVideo");
      setIsPlaying(false);
    } else {
      sendYouTubeCommand("playVideo");
      setIsPlaying(true);
    }
  }, [
    isPlaying,
    isYouTubeReady,
    sendYouTubeCommand,
  ]);

  /* ============================================================
     YOUTUBE MESSAGE EVENTS
  ============================================================ */

  useEffect(() => {
    const handleMessage = (
      event: MessageEvent
    ) => {
      if (
        event.origin !==
        "https://www.youtube.com"
      ) {
        return;
      }

      if (
        typeof event.data !== "string"
      ) {
        return;
      }

      try {
        const data = JSON.parse(event.data);

        /*
         * YouTube player states:
         * -1 unstarted
         *  0 ended
         *  1 playing
         *  2 paused
         *  3 buffering
         *  5 video cued
         */

        if (data.event === "onStateChange") {
          if (data.info === 1) {
            setIsPlaying(true);
          }

          if (data.info === 2) {
            setIsPlaying(false);
          }

          if (data.info === 0) {
            setIsPlaying(true);
          }
        }
      } catch {
        // Ignore non-JSON messages.
      }
    };

    window.addEventListener(
      "message",
      handleMessage
    );

    return () => {
      window.removeEventListener(
        "message",
        handleMessage
      );
    };
  }, []);

  /* ============================================================
     SECTION DOTS
  ============================================================ */

  const sections = isAr
    ? [
        "الرئيسية",
        "عن العيادة",
        "خدماتنا",
        "الأطباء",
        "تواصل",
      ]
    : [
        "Home",
        "About",
        "Services",
        "Doctors",
        "Contact",
      ];

  /* ============================================================
     SCROLL TO SECTIONS
  ============================================================ */

  const sectionIds = [
    "home",
    "about-us",
    "services",
    "doctors",
    "contact-us",
  ];

  const handleSectionClick = (
    index: number
  ) => {
    setActiveSection(index);

    const id = sectionIds[index];

    const element =
      document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  /* ============================================================
     TRACK CURRENT SECTION
  ============================================================ */

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition =
        window.scrollY + 180;

      let active = 0;

      sectionIds.forEach((id, index) => {
        const element =
          document.getElementById(id);

        if (
          element &&
          element.offsetTop <= scrollPosition
        ) {
          active = index;
        }
      });

      setActiveSection(active);
    };

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    handleScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  /* ============================================================
     RENDER
  ============================================================ */

  return (
    <section
      id="home"
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-black"
    >
      {/* ========================================================
          YOUTUBE BACKGROUND
      ======================================================== */}

      <div className="absolute inset-0 overflow-hidden">
        <iframe
          ref={iframeRef}
          src={youtubeUrl}
          title="Citrine Clinic Hero Video"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="
            absolute
            left-1/2
            top-1/2
            h-[56.25vw]
            min-h-full
            w-[177.78vh]
            min-w-full
            -translate-x-1/2
            -translate-y-1/2
            scale-[1.12]
            border-0
            pointer-events-none
          "
        />
      </div>

      {/* ========================================================
          VIDEO DARKENING
      ======================================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-black/35"
      />

      {/* ========================================================
          CINEMATIC VIGNETTE
      ======================================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.78) 100%)",
        }}
      />

      {/* ========================================================
          BOTTOM GRADIENT
      ======================================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-[3] h-40 pointer-events-none bg-gradient-to-t from-background via-background/50 to-transparent"
      />

      {/* ========================================================
          FILM GRAIN
      ======================================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[4] pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* ========================================================
          CINEMATIC LETTERBOX
      ======================================================== */}

      <motion.div
        initial={{
          height: 65,
        }}
        animate={{
          height: letterboxOpen ? 34 : 65,
        }}
        transition={{
          duration: 1.4,
        }}
        className="absolute top-0 left-0 right-0 z-[5] bg-black"
      />

      <motion.div
        initial={{
          height: 65,
        }}
        animate={{
          height: letterboxOpen ? 34 : 65,
        }}
        transition={{
          duration: 1.4,
        }}
        className="absolute bottom-0 left-0 right-0 z-[5] bg-black"
      />

      {/* ========================================================
          PARTICLES
      ======================================================== */}

      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[6] pointer-events-none"
      />

      {/* ========================================================
          CORNER DETAILS
      ======================================================== */}

      <div className="absolute top-10 start-10 z-[10] hidden h-10 w-10 border-s border-t border-primary/40 md:block" />

      <div className="absolute bottom-10 end-10 z-[10] hidden h-10 w-10 border-e border-b border-primary/40 md:block" />

      {/* ========================================================
          SIDE LINE
      ======================================================== */}

      <motion.div
        initial={{
          height: 0,
          opacity: 0,
        }}
        animate={{
          height: 200,
          opacity: 1,
        }}
        transition={{
          duration: 1.4,
          delay: 1,
        }}
        className="absolute start-10 top-1/2 z-[8] hidden w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-primary to-transparent md:block"
      />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.5,
          delay: 2,
        }}
        className="absolute start-[34px] top-1/2 z-[8] hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_15px_rgba(212,175,55,0.6)] md:block"
      />

      {/* ========================================================
          PLAY / PAUSE
      ======================================================== */}

      <motion.button
        type="button"
        onClick={toggleVideo}
        initial={{
          opacity: 0,
          scale: 0.85,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.6,
          delay: 1,
        }}
        className="
          absolute
          bottom-10
          start-1/2
          z-[12]
          flex
          h-12
          w-12
          -translate-x-1/2
          items-center
          justify-center
          rounded-full
          border
          border-primary/40
          bg-black/35
          text-primary
          backdrop-blur-md
          transition-all
          duration-300
          hover:border-primary
          hover:bg-primary/10
          hover:scale-105
        "
        aria-label={
          isPlaying
            ? isAr
              ? "إيقاف الفيديو"
              : "Pause video"
            : isAr
              ? "تشغيل الفيديو"
              : "Play video"
        }
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4 ms-0.5" />
        )}
      </motion.button>

      {/* ========================================================
          MAIN HERO CONTENT
      ======================================================== */}

      <div
        className={`relative z-[10] flex h-full items-center px-5 md:px-[8%] ${
          isRTL
            ? "justify-end"
            : "justify-start"
        }`}
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
          }}
          className="w-full max-w-[680px]"
        >
          {/* Glass panel */}
          <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-black/30 p-7 backdrop-blur-xl md:p-10 lg:p-12">
            {/* Panel glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -end-24 h-56 w-56 rounded-full bg-primary/[0.08] blur-3xl"
            />

            {/* Eyebrow */}
            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="relative flex items-center gap-3 mb-6"
            >
              <span className="h-px w-10 bg-gradient-to-r from-primary to-transparent" />

              <span className="text-xs uppercase tracking-[0.35em] text-primary">
                Citrine Clinic
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.3,
              }}
              className="relative font-serif leading-[1.05]"
            >
              <span className="block text-4xl font-light text-white md:text-5xl lg:text-6xl">
                {isAr
                  ? "جمالك"
                  : "Your Beauty"}
              </span>

              <span className="mt-1 block text-4xl font-bold gold-text md:text-5xl lg:text-6xl">
                {isAr
                  ? "بداية جديدة"
                  : "A New Beginning"}
              </span>

              <span className="mt-2 block text-3xl font-light italic text-white/80 md:text-4xl lg:text-5xl">
                {isAr
                  ? "لثقتك"
                  : "For Your Confidence"}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.5,
              }}
              className="relative mt-6 mb-8 max-w-md text-sm leading-relaxed text-white/55 md:text-base"
            >
              {isAr
                ? "نقدم تجربة تجمع بين الخبرة الطبية والدقة والاهتمام بالتفاصيل، لتمنحك نتيجة تليق بك."
                : "A refined experience where medical expertise, precision, and attention to detail come together to help you feel your best."}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.65,
              }}
              className="relative flex flex-wrap gap-3"
            >
              <Link
                to="/contact-us"
                className="group inline-flex items-center gap-3 rounded-full border border-primary/50 bg-primary/10 px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/15"
              >
                <span>
                  {t.hero?.cta ||
                    (isAr
                      ? "احجز استشارتك"
                      : "Book a Consultation")}
                </span>

                <ArrowIcon
                  className={`h-4 w-4 transition-transform ${
                    isRTL
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm text-white/70 backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                {t.hero?.ctaSecondary ||
                  (isAr
                    ? "اكتشف خدماتنا"
                    : "Explore Services")}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ========================================================
          SECTION INDICATORS
      ======================================================== */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 1.6,
        }}
        className="absolute end-8 top-1/2 z-[12] hidden -translate-y-1/2 flex-col gap-5 lg:flex"
      >
        {sections.map((section, index) => {
          const isActive =
            index === activeSection;

          return (
            <button
              key={section}
              type="button"
              onClick={() =>
                handleSectionClick(index)
              }
              className="group relative flex items-center justify-end"
              aria-label={section}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "scale-150 bg-primary shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                    : "bg-white/25 group-hover:bg-white/50"
                }`}
              />

              <span
                className={`absolute end-5 whitespace-nowrap text-[10px] uppercase tracking-[0.15em] text-white/50 transition-all duration-300 ${
                  isActive
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {section}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* ========================================================
          SCROLL INDICATOR
      ======================================================== */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 1.8,
        }}
        className="absolute end-8 bottom-10 z-[10] hidden flex-col items-center gap-3 md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.35em] text-white/30 [writing-mode:vertical-lr]">
          SCROLL
        </span>

        <div className="relative h-14 w-px overflow-hidden bg-gradient-to-b from-primary/70 to-transparent">
          <motion.div
            animate={{
              top: ["-100%", "100%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute start-0 h-full w-full bg-gradient-to-b from-transparent via-primary to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default VideoHero;