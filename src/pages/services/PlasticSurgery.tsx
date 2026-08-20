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

const PlasticSurgery = () => {
  const { language, isRTL, t } = useLanguage();

  const ArrowBack = isRTL ? ArrowRight : ArrowLeft;
  const ArrowForward = isRTL ? ArrowLeft : ArrowRight;

  const procedures = [
    {
      title:
        language === "en"
          ? "Rhinoplasty"
          : "تجميل الأنف",
      description:
        language === "en"
          ? "Refine and reshape the nose to create balanced, natural-looking results that complement your facial features."
          : "إعادة تشكيل وتحسين الأنف للحصول على نتائج متناسقة وطبيعية تتناسب مع ملامح الوجه.",
      image:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Facelift"
          : "شد الوجه",
      description:
        language === "en"
          ? "Refresh and rejuvenate your appearance with advanced facial lifting techniques designed for natural-looking results."
          : "استعد حيوية ونضارة مظهرك من خلال تقنيات شد الوجه المتقدمة للحصول على نتائج طبيعية.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Liposuction"
          : "شفط الدهون",
      description:
        language === "en"
          ? "Sculpt and contour specific areas of the body through precise and carefully planned fat removal."
          : "نحت وتحديد مناطق معينة من الجسم من خلال إزالة الدهون بدقة وبخطة مصممة لحالتك.",
      image:
        "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Breast Surgery"
          : "جراحة الثدي",
      description:
        language === "en"
          ? "Personalized augmentation, reduction, and lift procedures designed around your proportions and aesthetic goals."
          : "إجراءات تكبير وتصغير وشد الثدي المصممة وفقاً لتناسق الجسم وأهدافك الجمالية.",
      image:
        "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title:
        language === "en"
          ? "Tummy Tuck"
          : "شد البطن",
      description:
        language === "en"
          ? "Improve abdominal contour and achieve a firmer, smoother appearance with abdominoplasty."
          : "تحسين شكل البطن والحصول على مظهر أكثر تناسقاً وشداً من خلال عملية شد البطن.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
    },
  ];

  const benefits = [
    language === "en"
      ? "Personalized surgical planning"
      : "تخطيط جراحي مخصص",
    language === "en"
      ? "Board-certified specialist care"
      : "رعاية على يد أطباء متخصصين",
    language === "en"
      ? "Natural and harmonious results"
      : "نتائج طبيعية ومتناسقة",
    language === "en"
      ? "Comprehensive pre- and post-operative care"
      : "رعاية متكاملة قبل وبعد الجراحة",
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
                  ? "Advanced Plastic & Aesthetic Surgery"
                  : "جراحات التجميل والترميم المتقدمة"}
              </span>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
                <span className="gold-text">
                  {t.services.plasticSurgery.title}
                </span>
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-foreground/60 mb-8 max-w-xl">
                {t.services.plasticSurgery.description}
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
                  href="#procedures"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-foreground/10 hover:border-primary/40 transition-colors"
                >
                  {language === "en"
                    ? "Explore Procedures"
                    : "استكشف الإجراءات"}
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
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=90"
                  alt={
                    language === "en"
                      ? "Plastic surgery consultation"
                      : "استشارة جراحة تجميل"
                  }
                  className="w-full h-[500px] lg:h-[620px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-5 text-white">
                    <p className="text-sm font-medium mb-1">
                      {language === "en"
                        ? "Refined results. Thoughtful care."
                        : "نتائج متقنة. رعاية مدروسة."}
                    </p>

                    <p className="text-xs text-white/70 leading-relaxed">
                      {language === "en"
                        ? "A personalized surgical journey designed around your goals and proportions."
                        : "رحلة جراحية مخصصة مصممة حول أهدافك وتناسق جسمك وملامحك."}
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
                  ? "Enhance what makes you, you."
                  : "نُبرز جمالك الطبيعي."}
              </h2>
            </div>

            <div className="md:col-span-2">
              <p className="text-foreground/60 leading-relaxed max-w-3xl">
                {language === "en"
                  ? "Plastic surgery is not about changing who you are. It is about creating balance, proportion, and confidence through carefully planned procedures and natural-looking results."
                  : "جراحة التجميل لا تهدف إلى تغيير هويتك، بل إلى تحقيق التناسق والتوازن وتعزيز الثقة من خلال إجراءات مدروسة ونتائج طبيعية."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURED PROCEDURE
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
                  src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1600&q=90"
                  alt={
                    language === "en"
                      ? "Aesthetic surgery consultation"
                      : "استشارة جراحة تجميل"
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
                  ? "The Right Approach"
                  : "النهج الصحيح"}
              </span>

              <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-5">
                {language === "en"
                  ? "Precision, proportion, and a result that feels like you."
                  : "الدقة والتناسق ونتيجة تشعرك بأنها جزء منك."}
              </h2>

              <p className="text-foreground/60 leading-relaxed mb-8">
                {language === "en"
                  ? "Every procedure begins with understanding your goals, anatomy, and expectations. We focus on subtle refinement and carefully planned outcomes rather than a one-size-fits-all approach."
                  : "كل إجراء يبدأ بفهم أهدافك وتكوين جسمك وتوقعاتك. نركز على التحسين المتوازن والنتائج المدروسة بدلاً من اتباع أسلوب واحد يناسب الجميع."}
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
                    ? "Discuss Your Goals"
                    : "ناقش أهدافك معنا"}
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
          PROCEDURES
      ========================================================== */}
      <section
        id="procedures"
        className="py-24 bg-foreground/[0.02]"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-14">
            <span className="text-xs tracking-[0.25em] uppercase text-primary">
              {language === "en"
                ? "Our Procedures"
                : "إجراءاتنا"}
            </span>

            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-3 mb-5">
              {language === "en"
                ? "Surgical solutions designed around you."
                : "حلول جراحية مصممة خصيصاً لك."}
            </h2>

            <p className="text-foreground/60 leading-relaxed">
              {language === "en"
                ? "Explore our range of aesthetic procedures, each approached with careful planning, precision, and a focus on harmonious results."
                : "اكتشف مجموعة إجراءاتنا التجميلية، حيث يتم التعامل مع كل حالة بتخطيط دقيق واهتمام بالتفاصيل ونتائج متناسقة."}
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

                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />

                    {/* Number */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Hover Arrow */}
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
            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1800&q=90"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/65" />

            {/* CTA */}
            <div className="relative z-10 w-full px-6 py-20 md:px-16 lg:px-24 text-center text-white">
              <span className="text-xs tracking-[0.25em] uppercase text-primary">
                {language === "en"
                  ? "Your Transformation Starts Here"
                  : "رحلة التغيير تبدأ من هنا"}
              </span>

              <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4 mb-5">
                {language === "en"
                  ? "Ready to explore what's possible?"
                  : "مستعد لاكتشاف ما يمكن أن يتحقق؟"}
              </h2>

              <p className="max-w-xl mx-auto text-white/70 leading-relaxed mb-8">
                {language === "en"
                  ? "Book a private consultation with our specialists to discuss your goals, expectations, and the right treatment approach for you."
                  : "احجز استشارتك الخاصة مع أطبائنا المتخصصين لمناقشة أهدافك وتوقعاتك والخطة العلاجية المناسبة لك."}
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

export default PlasticSurgery;