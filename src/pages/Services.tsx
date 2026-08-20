import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Scissors,
  Sparkles,
  SmilePlus,
  Check,
} from "lucide-react";

const Services = () => {
  const { t, language, isRTL } = useLanguage();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const services = [
    {
      number: "01",
      icon: Scissors,
      title: t.services.plasticSurgery.title,
      description: t.services.plasticSurgery.description,
      href: "/services/plastic-surgery",
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=90",
      procedures:
        language === "en"
          ? [
              "Rhinoplasty",
              "Facelift",
              "Liposuction",
              "Breast Surgery",
              "Tummy Tuck",
            ]
          : [
              "تجميل الأنف",
              "شد الوجه",
              "شفط الدهون",
              "جراحة الثدي",
              "شد البطن",
            ],
    },
    {
      number: "02",
      icon: Sparkles,
      title: t.services.dermatology.title,
      description: t.services.dermatology.description,
      href: "/services/dermatology",
      image:
        "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1600&q=90",
      procedures:
        language === "en"
          ? [
              "Botox & Fillers",
              "Chemical Peels",
              "Laser Treatments",
              "Acne Treatment",
              "Skin Rejuvenation",
            ]
          : [
              "البوتوكس والفيلر",
              "التقشير الكيميائي",
              "علاجات الليزر",
              "علاج حب الشباب",
              "تجديد البشرة",
            ],
    },
    {
      number: "03",
      icon: SmilePlus,
      title: t.services.dental.title,
      description: t.services.dental.description,
      href: "/services/dental",
      image:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=90",
      procedures:
        language === "en"
          ? [
              "Dental Implants",
              "Veneers",
              "Teeth Whitening",
              "Orthodontics",
              "Root Canal",
            ]
          : [
              "زراعة الأسنان",
              "القشور",
              "تبييض الأسنان",
              "تقويم الأسنان",
              "علاج الجذور",
            ],
    },
  ];

  const philosophy = [
    language === "en"
      ? "Personalized treatment plans"
      : "خطط علاج مخصصة",
    language === "en"
      ? "Advanced technology and techniques"
      : "أحدث التقنيات والأساليب",
    language === "en"
      ? "Natural-looking results"
      : "نتائج طبيعية المظهر",
    language === "en"
      ? "A premium patient experience"
      : "تجربة راقية ومريحة للمريض",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />

      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="relative pt-32 lg:pt-40 pb-24 lg:pb-32">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center">
            {/* Content */}
            <motion.div
              initial={{
                opacity: 0,
                x: isRTL ? 40 : -40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary mb-6">
                <span className="w-8 h-px bg-primary" />
                {language === "en"
                  ? "Our Expertise"
                  : "خبراتنا"}
              </span>

              <h1 className="text-5xl md:text-6xl lg:text-8xl font-serif font-bold leading-[0.95] mb-8">
                <span className="block">
                  {language === "en"
                    ? "Care,"
                    : "رعاية،"}
                </span>

                <span className="gold-text block">
                  {language === "en"
                    ? "redefined."
                    : "بمفهوم جديد."}
                </span>
              </h1>

              <p className="text-lg md:text-xl text-foreground/60 leading-relaxed max-w-2xl mb-10">
                {t.services.subtitle}
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#our-services"
                  className="luxury-button inline-flex items-center justify-center gap-3 group"
                >
                  <span>
                    {language === "en"
                      ? "Explore Our Services"
                      : "استكشف خدماتنا"}
                  </span>

                  <ArrowIcon
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isRTL
                        ? "group-hover:-translate-x-1"
                        : "group-hover:translate-x-1"
                    }`}
                  />
                </a>

                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-foreground/10 hover:border-primary/40 transition-colors"
                >
                  {language === "en"
                    ? "Book Consultation"
                    : "احجز استشارة"}
                </Link>
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.9,
                delay: 0.1,
              }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1400&q=90"
                  alt={
                    language === "en"
                      ? "Premium medical care"
                      : "رعاية طبية متميزة"
                  }
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Floating label */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                  <span className="text-white/80 text-xs uppercase tracking-[0.2em]">
                    {language === "en"
                      ? "Premium Care"
                      : "رعاية متميزة"}
                  </span>

                  <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_20px_rgba(212,175,55,0.9)]" />
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-5 text-white">
                    <p className="font-serif text-xl mb-1">
                      {language === "en"
                        ? "Designed around you."
                        : "مصمم خصيصاً لك."}
                    </p>

                    <p className="text-sm text-white/60">
                      {language === "en"
                        ? "Expert care. Thoughtful details. Natural results."
                        : "خبرة طبية. تفاصيل مدروسة. نتائج طبيعية."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative number */}
              <span
                className={`absolute -bottom-10 ${
                  isRTL ? "-right-5" : "-left-5"
                } text-[110px] md:text-[140px] font-serif text-primary/[0.06] leading-none select-none`}
              >
                03
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTRO
      ========================================================== */}
      <section className="py-20 border-y border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-primary">
                {language === "en"
                  ? "A Different Approach"
                  : "منهج مختلف"}
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4">
                {language === "en"
                  ? "Where medical expertise meets refined aesthetics."
                  : "حيث تلتقي الخبرة الطبية بالجمال المتقن."}
              </h2>
            </div>

            <div>
              <p className="text-lg text-foreground/60 leading-relaxed max-w-2xl">
                {language === "en"
                  ? "Every service at Citrine begins with understanding you. Your needs, your goals, and your idea of the result you want to achieve."
                  : "كل خدمة في Citrine تبدأ بفهمك أنت، واحتياجاتك، وأهدافك، والصورة التي تتخيلها للنتيجة التي تريد الوصول إليها."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SERVICES
      ========================================================== */}
      <section
        id="our-services"
        className="py-24 lg:py-32"
      >
        <div className="container mx-auto px-4">
          {/* Heading */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.25em] text-primary">
                {language === "en"
                  ? "Our Services"
                  : "خدماتنا"}
              </span>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mt-4">
                {language === "en"
                  ? "Expertise across every detail."
                  : "خبرة في كل تفصيلة."}
              </h2>
            </div>

            <p className="max-w-md text-sm md:text-base text-foreground/50 leading-relaxed">
              {language === "en"
                ? "Explore our three core areas of expertise and discover the approach behind every treatment."
                : "اكتشف مجالات خبرتنا الأساسية وتعرّف على المنهج الذي نقوم من خلاله بتقديم كل خدمة."}
            </p>
          </div>

          {/* Service blocks */}
          <div className="space-y-8 lg:space-y-10">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{
                    opacity: 0,
                    y: 40,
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
                    delay: index * 0.08,
                  }}
                >
                  <Link
                    to={service.href}
                    className="group block"
                  >
                    <div
                      className={`grid lg:grid-cols-2 min-h-[480px] rounded-[2rem] overflow-hidden border border-foreground/10 bg-background hover:border-primary/30 transition-all duration-500 ${
                        index % 2 !== 0
                          ? "lg:[&>div:first-child]:order-2"
                          : ""
                      }`}
                    >
                      {/* Image - Fixed container dimensions */}
                      <div className="relative overflow-hidden min-h-[300px] lg:min-h-full aspect-[4/3] lg:aspect-auto">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        {/* Number */}
                        <div className="absolute top-6 left-6">
                          <span className="px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/15 text-white text-sm">
                            {service.number}
                          </span>
                        </div>

                        {/* Icon */}
                        <div className="absolute bottom-6 left-6 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>

                        {/* Hover arrow */}
                        <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <ArrowUpRight className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8 md:p-12 lg:p-14 flex flex-col justify-center">
                        <div className="max-w-xl">
                          <div className="flex items-center justify-between gap-4 mb-5">
                            <span className="text-xs uppercase tracking-[0.2em] text-primary">
                              {language === "en"
                                ? "Specialty"
                                : "تخصص"}
                            </span>

                            <span className="font-serif text-5xl text-primary/10">
                              {service.number}
                            </span>
                          </div>

                          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-5 group-hover:text-primary transition-colors duration-300">
                            {service.title}
                          </h3>

                          <p className="text-foreground/55 leading-relaxed mb-8">
                            {service.description}
                          </p>

                          {/* Procedures */}
                          <div className="flex flex-wrap gap-2 mb-10">
                            {service.procedures.map(
                              (procedure, procedureIndex) => (
                                <span
                                  key={procedureIndex}
                                  className="px-3 py-2 text-xs rounded-full bg-foreground/[0.04] border border-foreground/10 text-foreground/60"
                                >
                                  {procedure}
                                </span>
                              )
                            )}
                          </div>

                          {/* CTA */}
                          <div className="inline-flex items-center gap-3 text-primary">
                            <span className="text-sm font-medium">
                              {language === "en"
                                ? "Explore This Specialty"
                                : "اكتشف هذا التخصص"}
                            </span>

                            <ArrowIcon
                              className={`w-4 h-4 transition-transform duration-300 ${
                                isRTL
                                  ? "group-hover:-translate-x-2"
                                  : "group-hover:translate-x-2"
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          WHY US
      ========================================================== */}
      <section className="py-24 bg-foreground/[0.02] border-y border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            {/* Image */}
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
              }}
            >
              <div className="relative rounded-[2rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=90"
                  alt={
                    language === "en"
                      ? "Citrine patient experience"
                      : "تجربة المريض في Citrine"
                  }
                  className="w-full h-[480px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-white">
                    <p className="font-serif text-xl">
                      {language === "en"
                        ? "Precision in every step."
                        : "الدقة في كل خطوة."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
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
              }}
            >
              <span className="text-xs uppercase tracking-[0.25em] text-primary">
                {language === "en"
                  ? "The Citrine Difference"
                  : "ما يميز Citrine"}
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4 mb-6">
                {language === "en"
                  ? "Care that feels as considered as the result."
                  : "رعاية مدروسة بنفس قدر اهتمامنا بالنتيجة."}
              </h2>

              <p className="text-foreground/55 leading-relaxed mb-8">
                {language === "en"
                  ? "Our approach combines medical expertise, modern technology, and attention to detail to create an experience that is both effective and comfortable."
                  : "يجمع نهجنا بين الخبرة الطبية والتكنولوجيا الحديثة والاهتمام بأدق التفاصيل لنقدم تجربة فعالة ومريحة في الوقت نفسه."}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {philosophy.map((item, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-2xl border border-foreground/10 bg-background"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-primary" />
                      </div>

                      <span className="text-sm text-foreground/70 leading-relaxed">
                        {item}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================== */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative overflow-hidden rounded-[2rem] min-h-[500px] flex items-center justify-center"
          >
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=90"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/65" />

            <div className="relative z-10 px-6 py-20 text-center text-white max-w-3xl mx-auto">
              <span className="text-xs uppercase tracking-[0.3em] text-primary">
                {language === "en"
                  ? "Your Journey Starts Here"
                  : "رحلتك تبدأ من هنا"}
              </span>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mt-5 mb-6">
                {language === "en"
                  ? "Let's create a plan designed for you."
                  : "لنضع معاً خطة مصممة خصيصاً لك."}
              </h2>

              <p className="text-white/70 leading-relaxed max-w-xl mx-auto mb-9">
                {language === "en"
                  ? "Book your consultation and take the first step toward a more confident version of yourself."
                  : "احجز استشارتك وخذ الخطوة الأولى نحو نسخة أكثر ثقة من نفسك."}
              </p>

              <Link
                to="/contact-us"
                className="luxury-button inline-flex items-center justify-center gap-3 group"
              >
                <span>
                  {language === "en"
                    ? "Book Consultation"
                    : "احجز استشارة"}
                </span>

                <ArrowIcon
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isRTL
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;