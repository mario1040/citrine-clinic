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

const Dermatology = () => {
  const { language, isRTL, t } = useLanguage();

  const ArrowBack = isRTL ? ArrowRight : ArrowLeft;
  const ArrowForward = isRTL ? ArrowLeft : ArrowRight;

  const procedures = [
    {
      title:
        language === "en"
          ? "Botox & Fillers"
          : "البوتوكس والفيلر",
      description:
        language === "en"
          ? "Refine facial features, soften the appearance of lines, and restore natural-looking volume with personalized injectable treatments."
          : "إبراز ملامح الوجه وتخفيف مظهر الخطوط واستعادة الامتلاء الطبيعي من خلال علاجات حقن مخصصة.",
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b4?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Chemical Peels"
          : "التقشير الكيميائي",
      description:
        language === "en"
          ? "Refresh dull skin and improve texture with customized chemical peel treatments tailored to your skin needs."
          : "جدد بشرتك وحسن ملمسها من خلال جلسات تقشير كيميائي مخصصة لاحتياجات بشرتك.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Laser Treatments"
          : "علاجات الليزر",
      description:
        language === "en"
          ? "Advanced laser solutions designed to improve skin texture, pigmentation, and overall skin appearance."
          : "حلول ليزر متقدمة لتحسين ملمس البشرة والتصبغات والمظهر العام للجلد.",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Acne Treatment"
          : "علاج حب الشباب",
      description:
        language === "en"
          ? "Personalized dermatological care to manage acne, minimize breakouts, and support healthier-looking skin."
          : "رعاية جلدية مخصصة للتعامل مع حب الشباب وتقليل ظهوره ودعم الحصول على بشرة أكثر صحة.",
      image:
        "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Skin Rejuvenation"
          : "تجديد البشرة",
      description:
        language === "en"
          ? "Restore a fresher, brighter appearance with advanced rejuvenation treatments designed around your skin."
          : "استعد مظهراً أكثر نضارة وإشراقاً من خلال علاجات متقدمة لتجديد البشرة مصممة خصيصاً لك.",
      image:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=85",
    },
  ];

  const benefits = [
    language === "en"
      ? "Personalized skin assessments"
      : "تقييم مخصص لحالة البشرة",
    language === "en"
      ? "Advanced aesthetic technology"
      : "أحدث تقنيات التجميل والعناية",
    language === "en"
      ? "Natural-looking results"
      : "نتائج طبيعية المظهر",
    language === "en"
      ? "Treatment plans tailored to you"
      : "خطط علاج مصممة خصيصاً لك",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />

      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className="container mx-auto px-4">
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
                  ? "Advanced Dermatology & Aesthetics"
                  : "طب الجلدية والتجميل المتقدم"}
              </span>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
                <span className="gold-text">
                  {t.services.dermatology.title}
                </span>
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-foreground/60 mb-8 max-w-xl">
                {t.services.dermatology.description}
              </p>

              <div className="flex flex-wrap gap-4">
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

                <a
                  href="#treatments"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-foreground/10 hover:border-primary/40 transition-colors"
                >
                  {language === "en"
                    ? "Explore Treatments"
                    : "استكشف العلاجات"}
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
                  src="https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1600&q=90"
                  alt={
                    language === "en"
                      ? "Dermatology and skincare"
                      : "العناية بالبشرة والجلدية"
                  }
                  className="w-full h-[500px] lg:h-[620px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-5 text-white">
                    <p className="text-sm font-medium mb-1">
                      {language === "en"
                        ? "Healthy skin. Refined beauty."
                        : "بشرة صحية. جمال أكثر أناقة."}
                    </p>

                    <p className="text-xs text-white/70 leading-relaxed">
                      {language === "en"
                        ? "Personalized dermatology and aesthetic care in a premium environment."
                        : "رعاية جلدية وتجميلية مخصصة في بيئة راقية ومريحة."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          PHILOSOPHY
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
                  ? "Healthy skin. Confident you."
                  : "بشرة صحية. ثقة أكبر."}
              </h2>
            </div>

            <div className="md:col-span-2">
              <p className="text-foreground/60 leading-relaxed max-w-3xl">
                {language === "en"
                  ? "Great skin starts with understanding your individual needs. Our approach combines dermatological expertise with aesthetic precision to create natural and personalized results."
                  : "البشرة الجميلة تبدأ بفهم احتياجاتها الخاصة. لذلك نجمع بين الخبرة الجلدية والدقة الجمالية للوصول إلى نتائج طبيعية ومخصصة لكل حالة."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURED EXPERIENCE
      ========================================================== */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Image */}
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
                  src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1600&q=90"
                  alt={
                    language === "en"
                      ? "Premium skincare treatment"
                      : "جلسة عناية بالبشرة"
                  }
                  className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>

            {/* Content */}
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
                  ? "Personalized Skin Journey"
                  : "رحلة مخصصة لبشرتك"}
              </span>

              <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-5">
                {language === "en"
                  ? "Care that works with your skin, not against it."
                  : "رعاية تتوافق مع بشرتك، وليست ضدها."}
              </h2>

              <p className="text-foreground/60 leading-relaxed mb-8">
                {language === "en"
                  ? "Every skin type is different. We carefully evaluate your concerns and goals before creating a treatment approach tailored specifically to you."
                  : "كل نوع بشرة مختلف. لذلك نقيّم احتياجات بشرتك وأهدافك بعناية قبل وضع خطة علاج مصممة خصيصاً لك."}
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
                    ? "Start Your Skin Journey"
                    : "ابدأ رحلة بشرتك"}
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
          <div className="max-w-2xl mb-14">
            <span className="text-xs tracking-[0.25em] uppercase text-primary">
              {language === "en"
                ? "Our Treatments"
                : "علاجاتنا"}
            </span>

            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-3 mb-5">
              {language === "en"
                ? "Advanced care for healthier, more radiant skin."
                : "رعاية متقدمة لبشرة أكثر صحة وإشراقاً."}
            </h2>

            <p className="text-foreground/60 leading-relaxed">
              {language === "en"
                ? "Explore our range of dermatology and aesthetic treatments, designed around your individual skin concerns and goals."
                : "اكتشف مجموعة علاجات الجلدية والتجميل المصممة حول احتياجات بشرتك وأهدافك الخاصة."}
            </p>
          </div>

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

                    {/* Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />

                    {/* Number */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Arrow */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 text-white" />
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
            {/* Background */}
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1800&q=90"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/65" />

            {/* CTA Content */}
            <div className="relative z-10 w-full px-6 py-20 md:px-16 lg:px-24 text-center text-white">
              <span className="text-xs tracking-[0.25em] uppercase text-primary">
                {language === "en"
                  ? "Your Skin Starts Here"
                  : "رحلة بشرتك تبدأ من هنا"}
              </span>

              <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4 mb-5">
                {language === "en"
                  ? "Ready to reveal your best skin?"
                  : "جاهز لتكتشف أفضل نسخة من بشرتك؟"}
              </h2>

              <p className="max-w-xl mx-auto text-white/70 leading-relaxed mb-8">
                {language === "en"
                  ? "Book a consultation and let our dermatology team create a personalized treatment plan tailored to your skin."
                  : "احجز استشارتك ودع فريق الجلدية لدينا يضع لك خطة علاج مخصصة تناسب احتياجات بشرتك."}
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

export default Dermatology;