import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Tag,
} from "lucide-react";

const OffersSection = () => {
  const { t, language, isRTL } = useLanguage();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const offers = [
    {
      number: "01",
      title:
        language === "en"
          ? "Summer Glow Package"
          : "باقة توهج الصيف",
      description:
        language === "en"
          ? "Complete skin rejuvenation with HydraFacial + LED therapy."
          : "تجديد البشرة الكامل مع هيدرا فيشل + العلاج بالضوء.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=1000&fit=crop",
      tag:
        language === "en"
          ? "Save 30%"
          : "خصم ٣٠٪",
    },
    {
      number: "02",
      title:
        language === "en"
          ? "Smile Makeover"
          : "تجميل الابتسامة",
      description:
        language === "en"
          ? "Premium veneers with complimentary whitening treatment."
          : "قشور الأسنان الفاخرة مع تبييض مجاني.",
      image:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=1000&fit=crop",
      tag:
        language === "en"
          ? "Limited Time"
          : "لفترة محدودة",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32">
      {/* ======================================================
          BACKGROUND
      ======================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute top-0 end-0 h-full w-1/2 bg-gradient-to-l from-primary/[0.04] to-transparent" />

        <div className="absolute -start-32 top-40 h-96 w-96 rounded-full bg-primary/[0.06] blur-[130px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* ====================================================
            HEADER
        ===================================================== */}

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
          }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-primary">
            <Tag className="h-3.5 w-3.5" />

            <span className="text-[10px] uppercase tracking-[0.25em]">
              {language === "en"
                ? "Exclusive Offers"
                : "عروض حصرية"}
            </span>
          </div>

          <h2 className="font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {language === "en" ? (
              <>
                Exclusive{" "}
                <span className="italic gold-text">
                  Privileges
                </span>
              </>
            ) : (
              <>
                عروضنا{" "}
                <span className="italic gold-text">
                  المميزة
                </span>
              </>
            )}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.offers?.subtitle ||
              (language === "en"
                ? "Elevate your beauty with carefully curated seasonal packages."
                : "ارتقِ بجمالك مع باقاتنا الموسمية المصممة بعناية فائقة.")}
          </p>
        </motion.div>

        {/* ====================================================
            OFFERS
        ===================================================== */}

        <div className="flex flex-col gap-24 lg:gap-32">
          {offers.map((offer, index) => {
            const isEven = index % 2 === 0;

            /*
             * The contact page can read these parameters later:
             * /contact-us?offer=summer-glow-package
             */

            const offerSlug =
              offer.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, "");

            const contactUrl = `/contact-us?offer=${encodeURIComponent(
              offerSlug
            )}`;

            return (
              <motion.article
                key={offer.number}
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
                  margin: "-100px",
                }}
                transition={{
                  duration: 0.7,
                }}
                className={`relative flex flex-col items-center gap-8 lg:flex-row lg:gap-0 ${
                  isEven
                    ? ""
                    : "lg:flex-row-reverse"
                }`}
              >
                {/* ==================================================
                    LARGE NUMBER
                =================================================== */}

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[-5rem] font-serif text-[12rem] font-bold leading-none text-primary/[0.055] md:text-[18rem] ${
                    isEven
                      ? "end-[5%]"
                      : "start-[5%]"
                  }`}
                >
                  {offer.number}
                </div>

                {/* ==================================================
                    IMAGE
                =================================================== */}

                <div
                  className={`relative z-10 w-full px-4 lg:w-1/2 lg:px-10 ${
                    isEven
                      ? "lg:flex lg:justify-start"
                      : "lg:flex lg:justify-end"
                  }`}
                >
                  <div className="group relative w-full max-w-md">
                    {/* Outer frame */}
                    <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[4rem] border border-primary/10 bg-primary/[0.03] transition-transform duration-700 group-hover:translate-x-5 group-hover:translate-y-5" />

                    <div className="relative aspect-[3/4] overflow-hidden rounded-[4rem] rounded-b-[2rem] border border-primary/15 bg-card shadow-xl transition-all duration-700 group-hover:border-primary/35">
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

                      {/* image shine */}
                      <div className="absolute top-[-20%] -start-[70%] h-[150%] w-[45%] rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-1000 group-hover:start-[130%]" />
                    </div>

                    {/* Offer badge */}
                    <div
                      className={`absolute top-10 z-20 ${
                        isEven
                          ? "end-0"
                          : "start-0"
                      }`}
                    >
                      <div className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-lg transition-transform duration-500 group-hover:rotate-0 rotate-[3deg]">
                        {offer.tag}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ==================================================
                    CONTENT
                =================================================== */}

                <div
                  className={`relative z-20 w-full px-4 lg:w-[58%] ${
                    isEven
                      ? "lg:-ms-20"
                      : "lg:-me-20"
                  }`}
                >
                  <div className="rounded-3xl border border-border bg-card/80 p-7 shadow-xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/25 hover:shadow-2xl md:p-10">
                    {/* offer label */}
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Sparkles className="h-4 w-4" />
                      </div>

                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-primary">
                          {language === "en"
                            ? `Offer ${offer.number}`
                            : `العرض ${offer.number}`}
                        </p>

                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {offer.tag}
                        </p>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-3xl font-bold leading-tight md:text-4xl">
                      {offer.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                      {offer.description}
                    </p>

                    {/* Divider */}
                    <div className="my-7 h-px bg-border" />

                    {/* CTA */}
                    <Link
                      to={contactUrl}
                      className="group inline-flex items-center gap-4 rounded-full border border-primary/40 bg-primary/[0.03] px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary hover:bg-primary/5"
                    >
                      <span>
                        {language === "en"
                          ? "Claim This Offer"
                          : "احصل على العرض"}
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                        <ArrowIcon className="h-4 w-4" />
                      </span>
                    </Link>

                    <p className="mt-4 text-[11px] text-muted-foreground">
                      {language === "en"
                        ? "A member of our team will contact you to arrange your consultation."
                        : "سيتواصل معك أحد أفراد فريقنا لتنسيق موعد الاستشارة."}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;