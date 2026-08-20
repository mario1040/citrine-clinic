import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";

const Dental = () => {
  const { language, isRTL, t } = useLanguage();

  const ArrowBack = isRTL ? ArrowRight : ArrowLeft;
  const ArrowForward = isRTL ? ArrowLeft : ArrowRight;

  const procedures = [
    {
      title: language === "en" ? "Dental Implants" : "زراعة الأسنان",
      description:
        language === "en"
          ? "Restore your smile with advanced dental implants designed to look, feel, and function naturally."
          : "استعد ابتسامتك من خلال زراعة أسنان متقدمة مصممة لتمنحك مظهراً طبيعياً وإحساساً مريحاً ووظيفة تدوم.",
      image:
        "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: language === "en" ? "Veneers" : "قشور الأسنان",
      description:
        language === "en"
          ? "Create a refined and balanced smile with custom porcelain veneers tailored to your features."
          : "احصل على ابتسامة متناسقة وأنيقة من خلال قشور البورسلين المصممة خصيصاً لتناسب ملامحك.",
      image:
        "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: language === "en" ? "Teeth Whitening" : "تبييض الأسنان",
      description:
        language === "en"
          ? "Professional whitening treatments for a visibly brighter and more confident smile."
          : "جلسات تبييض احترافية للحصول على ابتسامة أكثر إشراقاً وثقة.",
      image:
        "https://images.unsplash.com/photo-1606265752439-1f18756aa2c4?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: language === "en" ? "Orthodontics" : "تقويم الأسنان",
      description:
        language === "en"
          ? "Modern braces and clear aligners for a straighter, healthier, and more confident smile."
          : "أحدث حلول تقويم الأسنان والمصففات الشفافة للحصول على ابتسامة أكثر انتظاماً وصحة.",
      image:
        "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: language === "en" ? "Root Canal" : "علاج جذور الأسنان",
      description:
        language === "en"
          ? "Precise root canal treatment focused on protecting and preserving your natural tooth."
          : "علاج دقيق لجذور الأسنان يركز على الحفاظ على أسنانك الطبيعية وحمايتها.",
      image:
        "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=85",
    },
  ];

  const benefits = [
    language === "en"
      ? "Personalized treatment plans"
      : "خطط علاج مخصصة",
    language === "en"
      ? "Advanced dental technology"
      : "أحدث تقنيات طب الأسنان",
    language === "en"
      ? "Natural-looking aesthetic results"
      : "نتائج جمالية طبيعية",
    language === "en"
      ? "Comfortable patient experience"
      : "تجربة مريحة للمريض",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />

      {/* =========================================================
          HERO SECTION
      ========================================================== */}
      <section className="pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className="container mx-auto px-4">
          {/* Back to Services */}
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/70 transition-colors mb-10"
          >
            <ArrowBack className="w-4 h-4" />
            <span>
              {language === "en"
                ? "Back to Services"
                : "العودة للخدمات"}
            </span>
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Hero Content */}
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
                duration: 0.7,
              }}
              className="max-w-2xl"
            >
              <span className="inline-block text-xs tracking-[0.25em] uppercase text-primary mb-5">
                {language === "en"
                  ? "Advanced Dental Care"
                  : "رعاية أسنان متقدمة"}
              </span>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
                <span className="gold-text">
                  {t.services.dental.title}
                </span>
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-foreground/60 mb-8 max-w-xl">
                {t.services.dental.description}
              </p>

              <div className="flex flex-wrap gap-4">
                {/* Book Consultation */}
                <Link
                  to="/contact-us"
                  className="luxury-button inline-flex items-center justify-center gap-3 group"
                >
                  <span>
                    {language === "en"
                      ? "Book Consultation"
                      : "احجز استشارة"}
                  </span>

                  <ArrowForward
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isRTL
                        ? "group-hover:-translate-x-1"
                        : "group-hover:translate-x-1"
                    }`}
                  />
                </Link>

                {/* Explore Treatments */}
                <a
                  href="#treatments"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-foreground/10 hover:border-primary/40 transition-colors"
                >
                  {language === "en"
                    ? "Explore Treatments"
                    : "استكشف الخدمات"}
                </a>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.8,
                delay: 0.1,
              }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-[2rem]">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=90"
                  alt={
                    language === "en"
                      ? "Modern dental clinic"
                      : "عيادة أسنان حديثة"
                  }
                  className="w-full h-[500px] lg:h-[620px] object-cover"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                {/* Floating Content */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-5 text-white">
                    <p className="text-sm font-medium mb-1">
                      {language === "en"
                        ? "A more confident smile starts here."
                        : "ابتسامتك الأكثر ثقة تبدأ من هنا."}
                    </p>

                    <p className="text-xs text-white/70 leading-relaxed">
                      {language === "en"
                        ? "Personalized dental care in a premium environment."
                        : "رعاية أسنان مخصصة في بيئة راقية ومريحة."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTRO / PHILOSOPHY
      ========================================================== */}
      <section className="py-20 border-y border-foreground/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10 items-center">
            <div>
              <span className="text-xs tracking-[0.25em] uppercase text-primary">
                {language === "en"
                  ? "Our Philosophy"
                  : "فلسفتنا"}
              </span>

              <h2 className="text-3xl md:text-4xl font-serif font-bold mt-3">
                {language === "en"
                  ? "Healthy teeth. Beautiful smiles."
                  : "أسنان صحية. ابتسامات أجمل."}
              </h2>
            </div>

            <div className="md:col-span-2">
              <p className="text-foreground/60 leading-relaxed max-w-3xl">
                {language === "en"
                  ? "We combine clinical precision with aesthetic dentistry to create results that are comfortable, natural, and uniquely yours."
                  : "نجمع بين الدقة الطبية وطب الأسنان التجميلي للوصول إلى نتائج مريحة وطبيعية ومصممة خصيصاً لكل حالة."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURED TREATMENT
      ========================================================== */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Featured Image */}
            <motion.div
              initial={{
                opacity: 0,
                x: isRTL ? 40 : -40,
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
              className={isRTL ? "lg:order-2" : ""}
            >
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=90"
                  alt={
                    language === "en"
                      ? "Advanced dental treatment"
                      : "علاج أسنان متقدم"
                  }
                  className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

            {/* Featured Content */}
            <motion.div
              initial={{
                opacity: 0,
                x: isRTL ? -40 : 40,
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
              }}
            >
              <span className="text-xs tracking-[0.25em] uppercase text-primary">
                {language === "en"
                  ? "Smile Transformation"
                  : "تحسين الابتسامة"}
              </span>

              <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-5">
                {language === "en"
                  ? "Designed for a smile that feels naturally yours."
                  : "ابتسامة مصممة لتبدو طبيعية وتشبهك."}
              </h2>

              <p className="text-foreground/60 leading-relaxed mb-8">
                {language === "en"
                  ? "Our cosmetic dental treatments are carefully planned around your facial features, personality, and individual goals."
                  : "يتم التخطيط لعلاجات الأسنان التجميلية بعناية بما يتناسب مع ملامح وجهك وشخصيتك وأهدافك الفردية."}
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>

                    <span className="text-sm text-foreground/70">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 mt-8 text-primary group"
              >
                <span>
                  {language === "en"
                    ? "Start Your Smile Journey"
                    : "ابدأ رحلة ابتسامتك"}
                </span>

                <ArrowForward
                  className={`w-4 h-4 transition-transform duration-300 ${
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

      {/* =========================================================
          TREATMENTS
      ========================================================== */}
      <section
        id="treatments"
        className="py-24 bg-foreground/[0.02]"
      >
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="max-w-2xl mb-14">
            <span className="text-xs tracking-[0.25em] uppercase text-primary">
              {language === "en"
                ? "Our Treatments"
                : "خدماتنا"}
            </span>

            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-3 mb-5">
              {language === "en"
                ? "Complete dental care, thoughtfully delivered."
                : "رعاية متكاملة لأسنانك، بتفاصيل مدروسة."}
            </h2>

            <p className="text-foreground/60 leading-relaxed">
              {language === "en"
                ? "Explore our range of dental treatments, from preventive care to advanced cosmetic and restorative solutions."
                : "اكتشف مجموعة خدماتنا، من الرعاية الوقائية إلى الحلول التجميلية والترميمية المتقدمة."}
            </p>
          </div>

          {/* Treatment Cards */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {procedures.map((procedure, index) => (
              <Link
                key={index}
                to="/contact-us"
                className="block group focus:outline-none"
                aria-label={
                  language === "en"
                    ? `Book consultation for ${procedure.title}`
                    : `احجز استشارة لخدمة ${procedure.title}`
                }
              >
                <motion.article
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
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                  }}
                  className="bg-background border border-foreground/10 rounded-[1.5rem] overflow-hidden hover:border-primary/40 hover:-translate-y-1 transition-all duration-500 cursor-pointer h-full"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={procedure.image}
                      alt={procedure.title}
                      className="w-full h-[260px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />

                    {/* Number */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Hover Icon */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <ArrowUpRight
                        className={`w-4 h-4 text-white transition-transform ${
                          isRTL
                            ? "group-hover:-translate-x-0.5"
                            : "group-hover:translate-x-0.5"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-serif font-semibold mb-3">
                      {procedure.title}
                    </h3>

                    <p className="text-sm text-foreground/55 leading-relaxed mb-6">
                      {procedure.description}
                    </p>

                    <div className="inline-flex items-center gap-2 text-sm text-primary">
                      <span>
                        {language === "en"
                          ? "Book Consultation"
                          : "احجز استشارة"}
                      </span>

                      <ArrowForward
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isRTL
                            ? "group-hover:-translate-x-1"
                            : "group-hover:translate-x-1"
                        }`}
                      />
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================== */}
      <section className="py-24">
        <div className="container mx-auto px-4">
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
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative overflow-hidden rounded-[2rem] min-h-[520px] flex items-center"
          >
            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1606265752439-1f18756aa2c4?auto=format&fit=crop&w=1800&q=90"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/65" />

            {/* Content */}
            <div className="relative z-10 w-full px-6 py-20 md:px-16 lg:px-24 text-center text-white">
              <span className="text-xs tracking-[0.25em] uppercase text-primary">
                {language === "en"
                  ? "Your Smile Starts Here"
                  : "ابتسامتك تبدأ من هنا"}
              </span>

              <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4 mb-5">
                {language === "en"
                  ? "Ready for a more confident smile?"
                  : "جاهز لابتسامة أكثر ثقة؟"}
              </h2>

              <p className="max-w-xl mx-auto text-white/70 leading-relaxed mb-8">
                {language === "en"
                  ? "Book a consultation and let our dental team create a personalized treatment plan tailored to you."
                  : "احجز استشارتك ودع فريق الأسنان لدينا يضع لك خطة علاج مخصصة تناسب احتياجاتك."}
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

                <ArrowForward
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

export default Dental;