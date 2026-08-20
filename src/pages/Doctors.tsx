import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Sparkles,
  Star,
} from "lucide-react";

const Doctors = () => {
  const { language, isRTL } = useLanguage();

  const isAr = language === "ar";

  const [hoveredDoctor, setHoveredDoctor] = useState<number | null>(
    null
  );

  const doctors = [
    {
      id: 1,
      name: isAr ? "د. نهله طارق" : "Dr. Nahla Tarek",
      specialty: isAr
        ? "الجلدية والتجميل"
        : "Dermatology & Aesthetics",
      credentials: isAr
        ? "دكتوراه في الطب • معتمدة"
        : "MD • FACS • Board Certified",
      bio: isAr
        ? "متخصصة في تجديد الوجه والإجراءات التجميلية الطبيعية."
        : "Specializing in facial rejuvenation and natural-looking aesthetic procedures.",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&h=1200&fit=crop",
    },
    {
      id: 2,
      name: isAr ? "د. داليا إسماعيل" : "Dr. Dalia Ismail",
      specialty: isAr ? "الأمراض الجلدية" : "Dermatology",
      credentials: isAr
        ? "دكتوراه في طب الجلدية"
        : "MD • PhD in Dermatology",
      bio: isAr
        ? "متخصصة في العلاجات غير الجراحية وصحة البشرة."
        : "Specializing in non-invasive treatments and advanced skin care.",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=900&h=1200&fit=crop",
    },
    {
      id: 3,
      name: isAr ? "د. ريهام عصام" : "Dr. Reham Essam",
      specialty: isAr
        ? "تجميل الأسنان"
        : "Aesthetic Dentistry",
      credentials: isAr
        ? "ماجستير التركيبات"
        : "DDS • MSc Prosthodontics",
      bio: isAr
        ? "تصمم ابتسامات متوازنة باستخدام أحدث تقنيات الأسنان."
        : "Creating balanced smile transformations with modern dental technology.",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=900&h=1200&fit=crop",
    },
    {
      id: 4,
      name: isAr ? "د. إيمان السعيد" : "Dr. Eman Al-Saeed",
      specialty: isAr
        ? "الجراحة التجميلية"
        : "Plastic Surgery",
      credentials: isAr
        ? "دكتوراه في الجراحة"
        : "MD • FRCS (Plast)",
      bio: isAr
        ? "متخصصة في تجميل الأنف وجراحات الثدي."
        : "Specializing in rhinoplasty and breast surgery.",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=900&h=1200&fit=crop",
    },
    {
      id: 5,
      name: isAr ? "د. سارة عبدالله" : "Dr. Sarah Abdullah",
      specialty: isAr ? "طب الليزر" : "Laser Medicine",
      credentials: isAr
        ? "دكتوراه في طب الليزر"
        : "MD • Laser Medicine",
      bio: isAr
        ? "خبيرة في تقنيات الليزر والعلاجات المتقدمة."
        : "An expert in laser technologies and advanced treatments.",
      image:
        "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=900&h=1200&fit=crop",
    },
    {
      id: 6,
      name: isAr ? "د. إبراهيم عبدالله" : "Dr. Ibrahim Abdullah",
      specialty: isAr
        ? "تقويم وزراعة الأسنان"
        : "Orthodontics & Implants",
      credentials: isAr
        ? "ماجستير تقويم الأسنان"
        : "DDS • MSc Orthodontics",
      bio: isAr
        ? "يجمع بين الدقة والتخطيط لصناعة ابتسامات صحية ومتوازنة."
        : "Combining precision and planning to create healthy, balanced smiles.",
      image:
        "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=900&h=1200&fit=crop",
    },
  ];

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />

      {/* ========================================================
          HERO
      ======================================================== */}

      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-[-10rem] start-[-8rem] w-[30rem] h-[30rem] rounded-full bg-primary/[0.06] blur-[120px]" />
          <div className="absolute top-20 end-[-8rem] w-[25rem] h-[25rem] rounded-full bg-primary/[0.04] blur-[110px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-end">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-primary" />

                <span className="text-[10px] uppercase tracking-[0.28em] text-primary">
                  {isAr
                    ? "فريق سيترين الطبي"
                    : "THE CITRINE MEDICAL TEAM"}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mt-6 font-serif text-5xl md:text-6xl lg:text-8xl font-bold leading-[0.94]"
              >
                {isAr ? (
                  <>
                    وجوه
                    <br />
                    <span className="gold-text italic">
                      الخبرة.
                    </span>
                  </>
                ) : (
                  <>
                    Meet the
                    <br />
                    <span className="gold-text italic">
                      experts.
                    </span>
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground"
              >
                {isAr
                  ? "مجموعة من الأطباء والمتخصصين يجمعون بين الخبرة، الدقة، والرؤية الحديثة للجمال الطبيعي."
                  : "A curated team of physicians and specialists combining expertise, precision, and a modern approach to natural beauty."}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:flex flex-col items-end"
            >
              <span className="font-serif text-[7rem] leading-none text-primary/10">
                06
              </span>

              <span className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {isAr ? "متخصصون" : "SPECIALISTS"}
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          DOCTORS GALLERY
      ======================================================== */}

      <section className="relative pb-24 lg:pb-32">
        <div className="container mx-auto px-4">
          {/* Intro */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-primary" />

                <span className="text-[10px] uppercase tracking-[0.28em] text-primary">
                  {isAr ? "أطباؤنا" : "OUR DOCTORS"}
                </span>
              </div>

              <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold">
                {isAr
                  ? "كل طبيب، منظور مختلف."
                  : "Every doctor. A different perspective."}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {isAr
                ? "مرّر فوق أي طبيب لاكتشاف تفاصيله وخبرته."
                : "Hover over any portrait to discover their expertise and story."}
            </p>
          </div>

          {/* =====================================================
              DESKTOP / TABLET GALLERY
          ====================================================== */}

          <div
            className="hidden md:grid md:grid-cols-6 gap-3 items-end"
            onMouseLeave={() => setHoveredDoctor(null)}
          >
            {doctors.map((doctor, index) => {
              const isHovered =
                hoveredDoctor === index;

              const isDimmed =
                hoveredDoctor !== null &&
                hoveredDoctor !== index;

              /*
               * Alternating heights create a more editorial,
               * art-gallery style rhythm.
               */
              const heights = [
                "h-[450px]",
                "h-[500px]",
                "h-[470px]",
                "h-[520px]",
                "h-[460px]",
                "h-[490px]",
              ];

              return (
                <motion.article
                  key={doctor.id}
                  initial={{
                    opacity: 0,
                    y: index % 2 === 0 ? 35 : 55,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    margin: "-70px",
                  }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                  }}
                  data-doctor-card
                  onMouseEnter={() =>
                    setHoveredDoctor(index)
                  }
                  animate={{
                    y: isHovered
                      ? -12
                      : isDimmed
                        ? 8
                        : 0,
                    scale: isHovered
                      ? 1.035
                      : isDimmed
                        ? 0.975
                        : 1,
                    opacity: isDimmed ? 0.6 : 1,
                  }}
                  transition={{
                    duration: 0.45,
                  }}
                  className={`group relative ${heights[index]} overflow-hidden rounded-[1.5rem] border border-border bg-card cursor-pointer ${
                    isHovered
                      ? "border-primary/35 z-30"
                      : "z-10"
                  }`}
                  style={{
                    transformOrigin: "center bottom",
                  }}
                >
                  {/* Image */}
                  <motion.img
                    src={doctor.image}
                    alt={doctor.name}
                    animate={{
                      scale: isHovered ? 1.11 : 1,
                    }}
                    transition={{
                      duration: 0.8,
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                  {/* Number */}
                  <span className="absolute top-4 start-4 font-serif text-5xl font-bold text-white/15 group-hover:text-white/25 transition-colors duration-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Specialty pill */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -8,
                    }}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      y: isHovered ? 0 : -8,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    className="absolute top-4 end-4"
                  >
                    <span className="rounded-full border border-white/15 bg-background/65 backdrop-blur-md px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-primary">
                      {doctor.specialty}
                    </span>
                  </motion.div>

                  {/* Bottom information */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-primary">
                      {doctor.specialty}
                    </p>

                    <h3 className="mt-2 font-serif text-xl font-semibold leading-tight">
                      {doctor.name}
                    </h3>

                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {doctor.credentials}
                    </p>

                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        height: isHovered ? "auto" : 0,
                      }}
                      transition={{
                        duration: 0.4,
                      }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                        {doctor.bio}
                      </p>

                      <Link
                        to="/contact-us"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-primary"
                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >
                        {isAr
                          ? "احجز استشارة"
                          : "Book Consultation"}

                        {isRTL ? (
                          <ArrowLeft className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                      </Link>
                    </motion.div>
                  </div>

                  {/* Animated light sweep */}
                  <motion.div
                    className="absolute top-[-30%] start-[-80%] h-[160%] w-[55%] rotate-[18deg] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                    animate={{
                      x: isHovered ? ["0%", "320%"] : "0%",
                    }}
                    transition={{
                      duration: 0.9,
                    }}
                  />
                </motion.article>
              );
            })}
          </div>

          {/* =====================================================
              MOBILE GALLERY
          ====================================================== */}

          <div className="md:hidden -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-5">
            {doctors.map((doctor, index) => (
              <motion.article
                key={doctor.id}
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
                  duration: 0.55,
                  delay: index * 0.05,
                }}
                className="relative shrink-0 snap-center w-[80vw] max-w-[330px] h-[480px] overflow-hidden rounded-[1.5rem] border border-border bg-card"
              >
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                <span className="absolute top-4 start-4 font-serif text-5xl font-bold text-white/15">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-primary">
                    {doctor.specialty}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-semibold">
                    {doctor.name}
                  </h3>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {doctor.credentials}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {doctor.bio}
                  </p>

                  <Link
                    to="/contact-us"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-primary"
                  >
                    {isAr
                      ? "احجز استشارة"
                      : "Book Consultation"}

                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* =====================================================
              TEAM META
          ====================================================== */}

          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-5 border-t border-border pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Sparkles className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-primary">
                  {isAr
                    ? "فريق متعدد التخصصات"
                    : "MULTIDISCIPLINARY TEAM"}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {isAr
                    ? "خبرات متعددة تحت سقف واحد"
                    : "Multiple specialties, one vision"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((item) => (
                <Star
                  key={item}
                  className="w-3.5 h-3.5 fill-primary text-primary"
                />
              ))}

              <span className="ms-2 text-xs text-muted-foreground">
                {isAr
                  ? "خبرة ورعاية متخصصة"
                  : "Specialist care"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          EDITORIAL STATEMENT
      ========================================================= */}

      <section className="relative border-y border-border bg-muted/30 py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-primary" />

                <span className="text-[10px] uppercase tracking-[0.25em] text-primary">
                  {isAr ? "فلسفتنا" : "OUR APPROACH"}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl md:text-4xl font-semibold">
                {isAr
                  ? "الخبرة وحدها لا تكفي."
                  : "Expertise alone is not enough."}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-[1.35] text-foreground/75">
                {isAr ? (
                  <>
                    <span className="gold-text italic">
                      الدقة
                    </span>{" "}
                    تصنع الفرق، و
                    <span className="gold-text italic">
                      {" "}
                      الفهم الحقيقي
                    </span>{" "}
                    لاحتياجات المريض هو ما يحول الخبرة إلى نتيجة.
                  </>
                ) : (
                  <>
                    <span className="gold-text italic">
                      Precision
                    </span>{" "}
                    creates the difference — and
                    <span className="gold-text italic">
                      {" "}
                      understanding
                    </span>{" "}
                    the patient is what turns expertise into a result.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          CTA
      ========================================================= */}

      <section className="relative overflow-hidden py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.05] blur-[120px]"
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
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
              }}
            >
              <CalendarCheck className="mx-auto w-7 h-7 text-primary" />

              <h2 className="mt-5 font-serif text-4xl md:text-5xl font-bold leading-tight">
                {isAr ? (
                  <>
                    ابدأ مع
                    <br />
                    <span className="gold-text italic">
                      الطبيب المناسب.
                    </span>
                  </>
                ) : (
                  <>
                    Start with the
                    <br />
                    <span className="gold-text italic">
                      right specialist.
                    </span>
                  </>
                )}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground">
                {isAr
                  ? "احجز استشارتك ودع فريق Citrine يساعدك في تحديد أفضل خطوة."
                  : "Book your consultation and let the Citrine team help you find the right next step."}
              </p>

              <Link
                to="/contact-us"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <CalendarCheck className="w-4 h-4" />

                <span>
                  {isAr
                    ? "احجز استشارتك"
                    : "Book a Consultation"}
                </span>

                <ArrowIcon
                  className={`w-4 h-4 transition-transform ${
                    isRTL
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Doctors;