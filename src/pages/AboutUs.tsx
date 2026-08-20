import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  animate,
} from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  Award,
  Users,
  Heart,
  Globe,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Gem,
  Stethoscope,
  CalendarCheck,
  Check,
} from "lucide-react";

/* ============================================================
   ANIMATED COUNTER
============================================================ */

const Counter = ({
  to,
  suffix = "",
}: {
  to: number;
  suffix?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });

  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (value) => {
        setVal(Math.round(value));
      },
    });

    return () => controls.stop();
  }, [inView, to]);

  return (
    <span
      ref={ref}
      dir="ltr"
      className="inline-block"
    >
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
};

/* ============================================================
   REVEAL COMPONENT
============================================================ */

const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 28,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: "-80px",
      }}
      transition={{
        duration: 0.7,
        delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ============================================================
   ABOUT PAGE
============================================================ */

const AboutUs = () => {
  const { t, language } = useLanguage();

  const isAr = language === "ar";

  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yImg1 = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 100]
  );

  const yImg2 = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -60]
  );

  const yText = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 100]
  );

  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0]
  );

  /* ==========================================================
     STATS
  ========================================================== */

  const stats = [
    {
      value: 15,
      suffix: "+",
      label: isAr
        ? "سنوات من التميز"
        : "Years of Excellence",
    },
    {
      value: 50,
      suffix: "+",
      label: isAr
        ? "متخصصون خبراء"
        : "Expert Specialists",
    },
    {
      value: 10,
      suffix: "K+",
      label: isAr
        ? "مريض سعيد"
        : "Happy Patients",
    },
    {
      value: 98,
      suffix: "%",
      label: isAr
        ? "معدل الرضا"
        : "Satisfaction Rate",
    },
  ];

  /* ==========================================================
     VALUES
  ========================================================== */

  const values = [
    {
      icon: Award,
      number: "01",
      title: isAr ? "التميز" : "Excellence",
      description: isAr
        ? "نسعى لأعلى المعايير في التجميل الطبي ورعاية المرضى دون أي تنازل عن الجودة."
        : "We pursue the highest standards in medical aesthetics and patient care without compromising quality.",
    },
    {
      icon: Users,
      number: "02",
      title: isAr ? "التخصيص" : "Personalization",
      description: isAr
        ? "كل خطة علاج تبدأ بفهم احتياجاتك وأهدافك وبنيتك الفريدة."
        : "Every treatment plan begins with understanding your unique goals, needs, and anatomy.",
    },
    {
      icon: Heart,
      number: "03",
      title: isAr ? "الاهتمام" : "Compassion",
      description: isAr
        ? "راحتك وثقتك جزء أساسي من كل خطوة في رحلتك معنا."
        : "Your comfort and confidence are essential parts of every step of your journey with us.",
    },
    {
      icon: Globe,
      number: "04",
      title: isAr ? "الابتكار" : "Innovation",
      description: isAr
        ? "نستخدم أحدث التقنيات والمعايير العالمية لتقديم نتائج مدروسة وآمنة."
        : "We embrace modern technology and global standards to deliver thoughtful and safe results.",
    },
  ];

  /* ==========================================================
     TIMELINE
  ========================================================== */

  const milestones = [
    {
      year: "2009",
      title: isAr ? "البداية" : "The Beginning",
      text: isAr
        ? "افتتاح أول فرع برؤية جديدة للطب التجميلي والرعاية المتخصصة."
        : "Our first branch opens with a new vision for aesthetic medicine and specialized care.",
    },
    {
      year: "2015",
      title: isAr ? "التوسع" : "Expansion",
      text: isAr
        ? "توسيع نطاق خدماتنا والوصول إلى المزيد من المرضى في الدلتا."
        : "We expand our reach and bring our approach to more patients across the Delta.",
    },
    {
      year: "2020",
      title: isAr ? "10 آلاف مريض" : "10K Patients",
      text: isAr
        ? "علامة فارقة بعد أن وثق بنا أكثر من عشرة آلاف مريض."
        : "A major milestone as more than ten thousand patients place their trust in us.",
    },
    {
      year: "2026",
      title: isAr ? "المستقبل" : "The Future",
      text: isAr
        ? "نواصل تطوير خدماتنا وتقنياتنا لبناء تجربة طبية أكثر تطوراً."
        : "We continue evolving our services and technology to create a more advanced care experience.",
    },
  ];

  /* ==========================================================
     MARQUEE
  ========================================================== */

  const marqueeItems = isAr
    ? [
        "جراحة التجميل",
        "الجلدية",
        "طب الأسنان",
        "الليزر",
        "العناية بالبشرة",
        "التجميل الطبي",
      ]
    : [
        "Plastic Surgery",
        "Dermatology",
        "Dentistry",
        "Laser",
        "Skincare",
        "Aesthetic Medicine",
      ];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-background overflow-x-hidden"
    >
      <Navbar />

      {/* ========================================================
          HERO
      ========================================================= */}

      <section
        ref={heroRef}
        className="relative min-h-screen overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 start-[-10%] w-[34rem] h-[34rem] rounded-full bg-primary/10 blur-[140px]" />

          <div className="absolute bottom-0 end-[-5%] w-[30rem] h-[30rem] rounded-full bg-primary/10 blur-[130px]" />
        </div>

        {/* Giant outline text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 start-0 select-none whitespace-nowrap font-serif font-bold text-[18vw] leading-none text-foreground/[0.025]"
        >
          CITRINE
        </div>

        <div className="container mx-auto px-4 pt-32 pb-20 lg:pt-40 lg:pb-28 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center min-h-[80vh]">
            {/* Hero Content */}

            <motion.div
              style={{
                y: yText,
                opacity: heroOpacity,
              }}
              className="lg:col-span-7"
            >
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
                  ease: "easeOut",
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] md:text-xs tracking-[0.18em] uppercase mb-7"
              >
                <Sparkles className="w-3.5 h-3.5" />

                <span>
                  {isAr
                    ? "عيادة سيترين — منذ ٢٠٠٩"
                    : "CITRINE CLINIC — EST. 2009"}
                </span>
              </motion.div>

              <h1 className="font-serif font-bold text-5xl md:text-7xl xl:text-8xl leading-[0.98]">
                <motion.span
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: 0.1,
                    ease: "easeOut",
                  }}
                  className="block"
                >
                  {isAr ? "فنّ الجمال،" : "The Art of"}
                </motion.span>

                <motion.span
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: 0.2,
                    ease: "easeOut",
                  }}
                  className="block italic gold-text"
                >
                  {isAr
                    ? "بمعايير طبية"
                    : "Beauty, Refined"}
                </motion.span>

                <motion.span
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: 0.3,
                    ease: "easeOut",
                  }}
                  className="block"
                >
                  {isAr ? "عالمية." : "by Medicine."}
                </motion.span>
              </h1>

              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.5,
                }}
                className="mt-8 max-w-2xl text-lg md:text-xl text-foreground/60 leading-relaxed"
              >
                {t.about.subtitle}
              </motion.p>

              {/* Buttons */}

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
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground shadow-[0_10px_30px_rgba(201,168,76,0.18)] hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(201,168,76,0.28)] transition-all duration-300"
                >
                  <CalendarCheck className="w-4 h-4" />

                  <span>
                    {isAr
                      ? "احجز استشارتك"
                      : "Book a Consultation"}
                  </span>
                </Link>

                <a
                  href="#our-story"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/10 bg-background/30 px-7 py-3.5 text-foreground/80 hover:border-primary/30 hover:text-primary transition-all duration-300"
                >
                  <span>
                    {isAr
                      ? "اكتشف قصتنا"
                      : "Discover Our Story"}
                  </span>

                  {isAr ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </a>
              </motion.div>
            </motion.div>

            {/* Hero Images */}

            <div className="lg:col-span-5 relative hidden lg:block h-[600px]">
              <motion.div
                style={{
                  y: yImg1,
                }}
                initial={{
                  opacity: 0,
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.2,
                  ease: "easeOut",
                }}
                className="absolute top-0 end-0 w-72 h-[390px] rounded-[2rem] overflow-hidden border border-primary/20 shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&h=900&fit=crop"
                  alt={
                    isAr
                      ? "عيادة سيترين"
                      : "Citrine Clinic"
                  }
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </motion.div>

              <motion.div
                style={{
                  y: yImg2,
                }}
                initial={{
                  opacity: 0,
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.4,
                  ease: "easeOut",
                }}
                className="absolute bottom-0 start-0 w-56 h-64 rounded-[1.5rem] overflow-hidden border border-border shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=600&fit=crop"
                  alt={
                    isAr
                      ? "الرعاية الطبية"
                      : "Medical care"
                  }
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>

              {/* Floating badge */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.8,
                }}
                className="absolute top-12 start-4 w-28 h-28 rounded-full bg-background/80 backdrop-blur-md border border-primary/20 shadow-lg flex items-center justify-center"
              >
                <div className="relative w-full h-full">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full animate-spin-slow"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="aboutCirclePath"
                        d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      />
                    </defs>

                    <text
                      className="fill-primary"
                      style={{
                        fontSize: "10.5px",
                        letterSpacing: "2.5px",
                      }}
                    >
                      <textPath href="#aboutCirclePath">
                        CITRINE CLINIC • SINCE 2009 •
                      </textPath>
                    </text>
                  </svg>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <Gem className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.3,
          }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/35"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase">
            {isAr ? "اكتشف المزيد" : "Scroll"}
          </span>

          <motion.div
            animate={{
              y: [0, 7, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
            }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================================
          MARQUEE
      ========================================================= */}

      <section
        className="overflow-hidden border-y border-primary/15 bg-primary/[0.04] py-5"
        dir="ltr"
      >
        <div className="flex w-max animate-marquee">
          {[...marqueeItems, ...marqueeItems].map(
            (item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-7 px-7 font-serif text-xl md:text-2xl text-foreground/60 whitespace-nowrap"
              >
                {item}

                <span className="text-xs text-primary">
                  ✦
                </span>
              </span>
            )
          )}
        </div>
      </section>

      {/* ========================================================
          STATS
      ========================================================= */}

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-[2rem] border border-foreground/10 bg-background/50 overflow-hidden">
            {stats.map((stat, index) => (
              <Reveal
                key={index}
                delay={index * 0.08}
                className={`px-5 md:px-8 py-10 text-center ${
                  index % 2 !== 0
                    ? "border-s border-foreground/10"
                    : ""
                } ${
                  index > 1
                    ? "border-t border-foreground/10 lg:border-t-0"
                    : ""
                } ${
                  index !== stats.length - 1
                    ? "lg:border-e lg:border-foreground/10"
                    : ""
                }`}
              >
                <div className="font-serif text-4xl md:text-6xl font-bold gold-text mb-2">
                  <Counter
                    to={stat.value}
                    suffix={stat.suffix}
                  />
                </div>

                <p className="text-xs md:text-sm text-foreground/45 tracking-wide">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          OUR STORY
      ========================================================= */}

      <section
        id="our-story"
        className="py-24 md:py-28 relative overflow-hidden"
      >
        <div className="absolute top-1/3 end-[-10%] w-[28rem] h-[28rem] rounded-full bg-primary/[0.06] blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
            {/* Images */}

            <div className="lg:col-span-5">
              <Reveal>
                <div className="relative">
                  <div className="overflow-hidden rounded-[2rem] border border-foreground/10 shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=1000&fit=crop"
                      alt={
                        isAr
                          ? "داخل عيادة سيترين"
                          : "Citrine Clinic interior"
                      }
                      className="w-full h-[500px] object-cover"
                    />
                  </div>

                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isAr ? -25 : 25,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.7,
                    }}
                    className="absolute -bottom-8 end-[-10px] md:end-[-25px] w-40 h-48 overflow-hidden rounded-2xl border-4 border-background shadow-xl"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=500&fit=crop"
                      alt={
                        isAr
                          ? "العناية بالمرضى"
                          : "Patient care"
                      }
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  <div className="absolute -top-4 start-[-8px] bg-primary text-primary-foreground rounded-2xl px-5 py-3 shadow-lg rotate-[-4deg]">
                    <span
                      dir="ltr"
                      className="block font-serif font-bold text-2xl"
                    >
                      15+
                    </span>

                    <span className="block text-[9px] tracking-[0.2em] uppercase">
                      {isAr ? "سنة خبرة" : "Years"}
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Story */}

            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-primary text-[10px] md:text-xs tracking-[0.3em] uppercase">
                  {isAr ? "قصتنا" : "Our Story"}
                </span>

                <h2 className="mt-4 mb-7 font-serif font-bold text-4xl md:text-5xl leading-tight">
                  {isAr
                    ? "دقة الطب،"
                    : "Medical precision,"}{" "}
                  <span className="italic gold-text">
                    {isAr
                      ? "وروح الفن."
                      : "an artist's soul."}
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="text-lg text-foreground/65 leading-[1.95] mb-6">
                  {isAr
                    ? "عيادة سيترين هي مركز طبي متخصص في جراحات التجميل والجلدية وطب الأسنان. نؤمن أن أفضل النتائج تبدأ من فهم دقيق لكل حالة، ثم تحويل هذا الفهم إلى خطة علاج متكاملة."
                    : "Citrine Clinic is a specialized medical center for plastic surgery, dermatology, and dentistry. We believe great results begin with understanding every case deeply and translating that understanding into a thoughtful treatment plan."}
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="text-foreground/55 leading-[1.9] mb-8">
                  {isAr
                    ? "نجمع بين الخبرة الطبية، التقنيات الحديثة، والاهتمام بالتفاصيل لنقدم تجربة أكثر راحة ونتائج أكثر طبيعية."
                    : "We combine medical expertise, modern technology, and attention to detail to create a more comfortable experience and more natural-looking results."}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <blockquote className="border-s-2 border-primary ps-5 md:ps-6 my-8 font-serif italic text-xl md:text-2xl text-foreground/80 leading-relaxed">
                  {isAr
                    ? "«كل حالة تبدأ بتقييم دقيق، وكل نتيجة ناجحة تبدأ بخطة مصممة خصيصاً لك.»"
                    : "“Every case begins with careful assessment, and every successful result begins with a plan designed around you.”"}
                </blockquote>
              </Reveal>

              <Reveal delay={0.25}>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-3 text-sm text-primary group"
                >
                  <span>
                    {isAr
                      ? "تحدث معنا عن احتياجاتك"
                      : "Talk to us about your needs"}
                  </span>

                  {isAr ? (
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  ) : (
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  )}
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          JOURNEY
      ========================================================= */}

      <section className="py-24 bg-secondary/20 border-y border-foreground/10">
        <div className="container mx-auto px-4">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-[10px] md:text-xs tracking-[0.3em] uppercase">
              {isAr ? "رحلتنا" : "The Journey"}
            </span>

            <h2 className="font-serif font-bold text-4xl md:text-5xl mt-4">
              {isAr
                ? "محطات صنعت "
                : "Milestones that shaped "}{" "}
              <span className="gold-text italic">
                {isAr ? "سيترين" : "Citrine"}
              </span>
            </h2>
          </Reveal>

          <div className="relative">
            <div className="hidden md:block absolute top-[26px] start-[8%] end-[8%] h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

            <div className="grid md:grid-cols-4 gap-10 md:gap-5">
              {milestones.map((milestone, index) => (
                <Reveal
                  key={index}
                  delay={index * 0.08}
                  className="relative text-center"
                >
                  <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-background border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                    <Stethoscope className="w-4 h-4" />
                  </div>

                  <div
                    dir="ltr"
                    className="mt-5 text-3xl font-serif font-bold gold-text"
                  >
                    {milestone.year}
                  </div>

                  <h3 className="mt-2 font-semibold text-lg">
                    {milestone.title}
                  </h3>

                  <p className="mt-2 text-sm text-foreground/50 leading-relaxed max-w-xs mx-auto">
                    {milestone.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          VALUES
      ========================================================= */}

      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <Reveal>
              <span className="text-primary text-[10px] md:text-xs tracking-[0.3em] uppercase">
                {isAr ? "قيمنا" : "Our Values"}
              </span>

              <h2 className="font-serif font-bold text-4xl md:text-5xl mt-4">
                {isAr ? "ما الذي يحرّك " : "What drives "}{" "}
                <span className="gold-text italic">
                  {isAr ? "سيترين؟" : "Citrine?"}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-md text-sm leading-relaxed text-foreground/50">
                {isAr
                  ? "أربع قيم نعيشها يومياً في كل تفصيلة، من أول استشارة حتى آخر متابعة."
                  : "Four principles we live every day — from the first consultation to the final follow-up."}
              </p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal
                  key={value.number}
                  delay={index * 0.08}
                >
                  <div className="group relative h-full min-h-[250px] overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-background p-7 md:p-9 hover:border-primary/25 transition-all duration-500">
                    {/* Large number */}
                    <span className="absolute -top-8 end-[-8px] font-serif text-[8rem] font-bold leading-none text-primary/[0.045] group-hover:text-primary/[0.08] transition-colors duration-500">
                      {value.number}
                    </span>

                    {/* Icon */}
                    <div className="relative z-10 w-12 h-12 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center mb-8 group-hover:rotate-6 group-hover:scale-105 transition-transform duration-500">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-serif text-2xl font-semibold mb-3">
                        {value.title}
                      </h3>

                      <p className="text-sm md:text-base leading-relaxed text-foreground/55 max-w-lg">
                        {value.description}
                      </p>
                    </div>

                    <div className="absolute bottom-0 start-0 h-px w-0 bg-primary group-hover:w-full transition-all duration-700" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          FINAL CTA
      ========================================================= */}

      <section className="relative py-28 md:py-32 overflow-hidden border-t border-foreground/10">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-primary/10 blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <Sparkles className="w-7 h-7 text-primary mx-auto mb-6" />

            <span className="text-primary text-[10px] md:text-xs tracking-[0.3em] uppercase">
              {isAr
                ? "ابدأ رحلتك"
                : "Start Your Journey"}
            </span>

            <h2 className="font-serif font-bold text-4xl md:text-6xl leading-tight mt-4">
              {isAr
                ? "جمالك يستحق"
                : "Your beauty deserves"}{" "}
              <span className="italic gold-text">
                {isAr
                  ? "لمسة سيترين."
                  : "the Citrine touch."}
              </span>
            </h2>

            <p className="mt-6 text-foreground/55 leading-relaxed max-w-xl mx-auto">
              {isAr
                ? "احجز استشارتك اليوم ودع فريقنا يصمم لك رحلة علاجية مخصصة، مدروسة من أول خطوة."
                : "Book your consultation today and let our team design a personalized journey tailored to you from the very first step."}
            </p>

            <Link
              to="/contact-us"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground shadow-[0_12px_35px_rgba(201,168,76,0.18)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(201,168,76,0.28)] transition-all duration-300"
            >
              <CalendarCheck className="w-4 h-4" />

              <span>
                {isAr
                  ? "ابدأ رحلتك الآن"
                  : "Start Your Journey"}
              </span>
            </Link>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-foreground/35">
              <span className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-primary" />
                {isAr ? "استشارة مخصصة" : "Personalized consultation"}
              </span>

              <span className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-primary" />
                {isAr ? "رعاية متكاملة" : "Complete care"}
              </span>

              <span className="inline-flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-primary" />
                {isAr ? "خبرة متخصصة" : "Specialist expertise"}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;