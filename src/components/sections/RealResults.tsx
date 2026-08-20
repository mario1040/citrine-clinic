import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  User,
  Smile,
  Syringe,
  Eraser,
  Scissors,
  Activity,
  ArrowUpRight,
} from "lucide-react";

/* ============================================================
   TYPES
============================================================ */

interface Case {
  before: string;
  after: string;
}

interface Specialty {
  id: string;
  labelEn: string;
  labelAr: string;
  icon: React.ReactNode;
  cases: Case[];
}

/* ============================================================
   DATA
============================================================ */

const specialties: Specialty[] = [
  {
    id: "hair-transplant",
    labelEn: "Hair Transplant",
    labelAr: "زراعة الشعر",
    icon: <User className="w-5 h-5" />,
    cases: [
      {
        before: "/images/imagecb2.png",
        after: "/images/imageca2.png",
      },
      {
        before: "/images/image (37).png",
        after: "/images/imageca3.png",
      },
      {
        before: "/images/image (38).png",
        after: "/images/imageca4.png",
      },
    ],
  },
  {
    id: "lip-filler",
    labelEn: "Lip Filler",
    labelAr: "فيلر الشفايف",
    icon: <Smile className="w-5 h-5" />,
    cases: [
      {
        before: "/images/imagecb5.png",
        after: "/images/imageca5.png",
      },
      {
        before: "/images/imagecb6.png",
        after: "/images/imageca6.png",
      },
      {
        before: "/images/imagecb8.png",
        after: "/images/imageca8.png",
      },
    ],
  },
  {
    id: "peeling",
    labelEn: "Peeling",
    labelAr: "التقشير",
    icon: <Eraser className="w-5 h-5" />,
    cases: [
      {
        before: "/images/imagecb1.png",
        after: "/images/imageca1.png",
      },
    ],
  },
  {
    id: "rhinoplasty",
    labelEn: "Surgical Rhinoplasty",
    labelAr: "تجميل الأنف الجراحي",
    icon: <Scissors className="w-5 h-5" />,
    cases: [
      {
        before: "/images/imagecb10.png",
        after: "/images/imageca10.png",
      },
    ],
  },
  {
    id: "marionette",
    labelEn: "Marionette Lines",
    labelAr: "فيلر خطوط الحزن",
    icon: <Syringe className="w-5 h-5" />,
    cases: [
      {
        before: "/images/imagecb9.png",
        after: "/images/imageca9.png",
      },
    ],
  },
  {
    id: "baldness",
    labelEn: "Hereditary Baldness",
    labelAr: "الصلع الوراثي",
    icon: <Sparkles className="w-5 h-5" />,
    cases: [],
  },
  {
    id: "dermatology",
    labelEn: "Dermatology",
    labelAr: "الجلدية",
    icon: <Activity className="w-5 h-5" />,
    cases: [
      {
        before: "/images/imagecb7.png",
        after: "/images/imageca7.png",
      },
    ],
  },
];

/* ============================================================
   BEFORE / AFTER SLIDER
============================================================ */

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  language: string;
}

const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  language,
}: BeforeAfterSliderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const sliderX = useMotionValue(0);

  const clipPercentage = useTransform(sliderX, (x) => {
    if (!containerWidth) return 50;

    const value =
      ((x + containerWidth / 2) / containerWidth) * 100;

    return Math.min(100, Math.max(0, value));
  });

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(
          containerRef.current.offsetWidth
        );
      }
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    sliderX.set(0);
  }, [beforeImage, afterImage, containerWidth, sliderX]);

  const dragConstraints =
    containerWidth > 0
      ? {
          left: -containerWidth / 2,
          right: containerWidth / 2,
        }
      : {
          left: 0,
          right: 0,
        };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] overflow-hidden bg-muted cursor-ew-resize select-none"
    >
      {/* BEFORE */}
      <div className="absolute inset-0">
        <img
          src={beforeImage}
          alt={language === "en" ? "Before" : "قبل"}
          className="w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        <div className="absolute top-5 start-5 z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
            {language === "en" ? "Before" : "قبل"}
          </span>
        </div>
      </div>

      {/* AFTER */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath: useTransform(
            clipPercentage,
            (value) => `inset(0 0 0 ${value}%)`
          ),
        }}
      >
        <img
          src={afterImage}
          alt={language === "en" ? "After" : "بعد"}
          className="w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        <div className="absolute top-5 end-5 z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-foreground shadow-lg">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground/70" />
            {language === "en" ? "After" : "بعد"}
          </span>
        </div>
      </motion.div>

      {/* HANDLE */}
      <motion.div
        drag="x"
        dragConstraints={dragConstraints}
        dragElastic={0}
        dragMomentum={false}
        style={{
          x: sliderX,
          translateX: "-50%",
        }}
        className="absolute inset-y-0 left-1/2 z-20 flex items-center justify-center touch-none"
      >
        <div className="absolute inset-y-0 w-px bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.25)]" />

        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background shadow-xl cursor-grab active:cursor-grabbing">
          <div className="flex items-center gap-0.5 text-primary">
            <ChevronLeft className="h-4 w-4" />
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
      </motion.div>

      {/* HINT */}
      <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 pointer-events-none">
        <span className="rounded-full border border-white/10 bg-black/45 px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
          {language === "en"
            ? "Drag to compare"
            : "اسحب للمقارنة"}
        </span>
      </div>
    </div>
  );
};

/* ============================================================
   MAIN COMPONENT
============================================================ */

const RealResults = () => {
  const { language, isRTL } = useLanguage();

  const availableSpecialties = specialties.filter(
    (specialty) => specialty.cases.length > 0
  );

  const [activeSpecialty, setActiveSpecialty] =
    useState<Specialty>(availableSpecialties[0]);

  const [activeCaseIndex, setActiveCaseIndex] =
    useState(0);

  const currentCase =
    activeSpecialty.cases[activeCaseIndex];

  /* ==========================================================
     SPECIALTY CHANGE
  ========================================================== */

  const handleSpecialtyChange = (
    specialty: Specialty
  ) => {
    setActiveSpecialty(specialty);
    setActiveCaseIndex(0);
  };

  /* ==========================================================
     CASE NAVIGATION
  ========================================================== */

  const handleNextCase = () => {
    setActiveCaseIndex((current) =>
      current >= activeSpecialty.cases.length - 1
        ? 0
        : current + 1
    );
  };

  const handlePrevCase = () => {
    setActiveCaseIndex((current) =>
      current <= 0
        ? activeSpecialty.cases.length - 1
        : current - 1
    );
  };

  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-28 lg:py-32">
      {/* ========================================================
          SUBTLE BACKGROUND
      ========================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-40 start-[-10%] h-[32rem] w-[32rem] rounded-full bg-primary/[0.05] blur-[120px]" />

        <div className="absolute -bottom-40 end-[-10%] h-[28rem] w-[28rem] rounded-full bg-primary/[0.04] blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* ======================================================
            HEADER
        ======================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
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
            ease: "easeOut",
          }}
          className="mb-12 md:mb-14 max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary" />

            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-primary">
              {language === "en"
                ? "Transformation Gallery"
                : "معرض النتائج"}
            </span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05]">
            {language === "en" ? (
              <>
                Real results.
                <br />
                <span className="italic gold-text">
                  Real confidence.
                </span>
              </>
            ) : (
              <>
                نتائج حقيقية.
                <br />
                <span className="italic gold-text">
                  ثقة حقيقية.
                </span>
              </>
            )}
          </h2>

          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
            {language === "en"
              ? "Explore selected transformations from our specialties and compare each result before and after."
              : "استكشف مجموعة مختارة من النتائج في مختلف تخصصاتنا وقارن كل حالة قبل وبعد."}
          </p>
        </motion.div>

        {/* ======================================================
            SPECIALTIES NAVIGATION
        ======================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="mb-8"
        >
          <div className="flex gap-2.5 overflow-x-auto pb-3 scrollbar-none">
            {availableSpecialties.map(
              (specialty) => {
                const active =
                  activeSpecialty.id === specialty.id;

                return (
                  <button
                    key={specialty.id}
                    type="button"
                    onClick={() =>
                      handleSpecialtyChange(
                        specialty
                      )
                    }
                    className={`group shrink-0 inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 transition-all duration-300 ${
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                        : "border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                        active
                          ? "bg-primary-foreground/10"
                          : "bg-primary/5 text-primary"
                      }`}
                    >
                      {specialty.icon}
                    </span>

                    <span className="text-sm font-medium whitespace-nowrap">
                      {language === "en"
                        ? specialty.labelEn
                        : specialty.labelAr}
                    </span>
                  </button>
                );
              }
            )}
          </div>
        </motion.div>

        {/* ======================================================
            SHOWCASE
        ======================================================= */}

        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-6 lg:gap-8 items-stretch">
          {/* ====================================================
              BEFORE / AFTER
          ===================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: isRTL ? 30 : -30,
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
              ease: "easeOut",
            }}
            className="relative"
          >
            <div className="luxury-card overflow-hidden p-0">
              <AnimatePresence mode="wait">
                {currentCase && (
                  <motion.div
                    key={`${activeSpecialty.id}-${activeCaseIndex}`}
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                  >
                    <BeforeAfterSlider
                      beforeImage={currentCase.before}
                      afterImage={currentCase.after}
                      language={language}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* NAVIGATION */}
              {activeSpecialty.cases.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevCase}
                    aria-label={
                      language === "en"
                        ? "Previous case"
                        : "الحالة السابقة"
                    }
                    className="absolute start-4 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-primary shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-background"
                  >
                    {isRTL ? (
                      <ChevronRight className="h-5 w-5" />
                    ) : (
                      <ChevronLeft className="h-5 w-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextCase}
                    aria-label={
                      language === "en"
                        ? "Next case"
                        : "الحالة التالية"
                    }
                    className="absolute end-4 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-primary shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-background"
                  >
                    {isRTL ? (
                      <ChevronLeft className="h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5" />
                    )}
                  </button>
                </>
              )}
            </div>

            {/* CASE FOOTER */}
            <div className="mt-4 flex items-center justify-between gap-4 px-1">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary">
                  {language === "en"
                    ? "Current specialty"
                    : "التخصص الحالي"}
                </p>

                <p className="mt-1 font-serif text-lg font-semibold text-foreground">
                  {language === "en"
                    ? activeSpecialty.labelEn
                    : activeSpecialty.labelAr}
                </p>
              </div>

              <div
                dir="ltr"
                className="text-xs text-muted-foreground"
              >
                {activeCaseIndex + 1} /{" "}
                {activeSpecialty.cases.length}
              </div>
            </div>

            {/* DOTS */}
            {activeSpecialty.cases.length > 1 && (
              <div className="mt-3 flex gap-1.5 px-1">
                {activeSpecialty.cases.map(
                  (_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() =>
                        setActiveCaseIndex(index)
                      }
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeCaseIndex === index
                          ? "w-8 bg-primary"
                          : "w-2 bg-muted-foreground/25 hover:bg-muted-foreground/40"
                      }`}
                      aria-label={
                        language === "en"
                          ? `Case ${index + 1}`
                          : `الحالة ${index + 1}`
                      }
                    />
                  )
                )}
              </div>
            )}
          </motion.div>

          {/* ====================================================
              SIDE PANEL
          ===================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: isRTL ? -30 : 30,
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
              delay: 0.1,
              ease: "easeOut",
            }}
            className="luxury-card flex flex-col justify-between p-7 md:p-8"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-primary">
                    {language === "en"
                      ? "Selected treatment"
                      : "العلاج المختار"}
                  </span>

                  <h3 className="mt-2 font-serif text-3xl md:text-4xl font-semibold leading-tight text-foreground">
                    {language === "en"
                      ? activeSpecialty.labelEn
                      : activeSpecialty.labelAr}
                  </h3>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/15 text-primary">
                  {activeSpecialty.icon}
                </div>
              </div>

              <p className="mt-6 text-sm md:text-base leading-[1.9] text-muted-foreground">
                {language === "en"
                  ? "A selected patient transformation from this specialty. Use the comparison slider to explore the result before and after treatment."
                  : "حالة مختارة من هذا التخصص. استخدم شريط المقارنة لاستكشاف النتيجة قبل العلاج وبعده."}
              </p>

              {/* Divider */}
              <div className="my-7 h-px bg-border" />

              {/* CASES */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {language === "en"
                      ? "Available cases"
                      : "الحالات المتاحة"}
                  </span>

                  <span
                    dir="ltr"
                    className="text-xs text-primary"
                  >
                    {activeCaseIndex + 1} /{" "}
                    {activeSpecialty.cases.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeSpecialty.cases.map(
                    (_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() =>
                          setActiveCaseIndex(index)
                        }
                        className={`flex h-9 min-w-9 items-center justify-center rounded-full border px-3 text-xs transition-all duration-300 ${
                          activeCaseIndex === index
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                        }`}
                      >
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* TIP */}
              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-muted/50 border border-border p-4">
                <Sparkles className="w-4 h-4 shrink-0 text-primary mt-0.5" />

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {language === "en"
                    ? "Drag the center handle across the image to compare both results."
                    : "اسحب المؤشر الموجود في المنتصف لمقارنة النتيجتين."}
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {language === "en"
                      ? "Want a similar transformation?"
                      : "هل ترغب في نتيجة مشابهة؟"}
                  </p>

                  <p className="mt-1 font-serif text-lg font-semibold text-foreground">
                    {language === "en"
                      ? "Book your consultation."
                      : "احجز استشارتك."}
                  </p>
                </div>

                <Link
                  to="/contact-us"
                  className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_20px_rgba(0,0,0,0.10)] transition-all hover:scale-105"
                  aria-label={
                    language === "en"
                      ? "Book consultation"
                      : "احجز استشارة"
                  }
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RealResults;