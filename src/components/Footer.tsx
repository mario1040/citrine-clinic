import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  ArrowUp,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";

/* ============================================================
   TIKTOK ICON
============================================================ */

const TiktokIcon = ({
  className,
}: {
  className?: string;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

/* ============================================================
   FOOTER
============================================================ */

const Footer = () => {
  const { t, language, isRTL } = useLanguage();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const quickLinks = [
    {
      href: "/",
      label:
        t.nav?.home ||
        (language === "en" ? "Home" : "الرئيسية"),
    },
    {
      href: "/about-us",
      label:
        t.nav?.about ||
        (language === "en" ? "About Us" : "من نحن"),
    },
    {
      href: "/services",
      label:
        t.nav?.services ||
        (language === "en" ? "Services" : "الخدمات"),
    },
    {
      href: "/doctors",
      label:
        t.nav?.doctors ||
        (language === "en" ? "Doctors" : "الأطباء"),
    },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/citrine_clinic/",
      label: "Instagram",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/citrineclinic/",
      label: "Facebook",
    },
    {
      icon: TiktokIcon,
      href: "https://www.tiktok.com/@citrine.clinic7",
      label: "TikTok",
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/@citrineclinic",
      label: "YouTube",
    },
  ];

  const serviceLinks = [
    {
      href: "/services/plastic-surgery",
      label:
        language === "en"
          ? "Plastic Surgery"
          : "جراحة التجميل",
    },
    {
      href: "/services/dermatology",
      label:
        language === "en"
          ? "Dermatology"
          : "الجلدية",
    },
    {
      href: "/services/dental",
      label:
        language === "en"
          ? "Dental"
          : "الأسنان",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-muted/40 text-foreground"
    >
      {/* ========================================================
          TOP ACCENT
      ========================================================= */}

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* subtle ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[30rem] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">
        {/* ======================================================
            MAIN FOOTER
        ======================================================= */}

        <div className="py-16 md:py-20">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* ==================================================
                BRAND
            =================================================== */}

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
              className="lg:col-span-5"
            >
              <Link
                to="/"
                className="inline-block"
              >
                <span className="font-serif text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
                  Citrine
                  <span className="text-primary">.</span>
                </span>
              </Link>

              <p className="mt-5 max-w-md text-sm md:text-base leading-8 text-muted-foreground">
                {t.footer?.tagline ||
                  (language === "en"
                    ? "Where medical expertise meets refined aesthetics. Thoughtful care, precise treatments, and an experience designed around you."
                    : "حيث تلتقي الخبرة الطبية بالجمال المتقن. رعاية مدروسة، علاجات دقيقة، وتجربة مصممة خصيصاً لك.")}
              </p>

              {/* Social */}
              <div className="mt-7 flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={{
                        y: -3,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* ==================================================
                EXPLORE
            =================================================== */}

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
                delay: 0.08,
                ease: "easeOut",
              }}
              className="lg:col-span-2"
            >
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                {language === "en"
                  ? "Explore"
                  : "استكشف"}
              </p>

              <nav className="space-y-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />

                    <span>{link.label}</span>
                  </Link>
                ))}
              </nav>
            </motion.div>

            {/* ==================================================
                SPECIALTIES
            =================================================== */}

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
                delay: 0.16,
                ease: "easeOut",
              }}
              className="lg:col-span-2"
            >
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                {language === "en"
                  ? "Specialties"
                  : "التخصصات"}
              </p>

              <nav className="space-y-3">
                {serviceLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />

                    <span>{link.label}</span>
                  </Link>
                ))}
              </nav>
            </motion.div>

            {/* ==================================================
                CONTACT
            =================================================== */}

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
                delay: 0.24,
                ease: "easeOut",
              }}
              className="lg:col-span-3"
            >
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                {language === "en"
                  ? "Contact"
                  : "تواصل معنا"}
              </p>

              <div className="space-y-4">
                <a
                  href="#"
                  className="group flex items-start gap-3"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                  <span className="text-sm leading-6 text-muted-foreground transition-colors group-hover:text-foreground">
                    {t.footer?.address ||
                      "El-Gomhoria St, Mansoura, Egypt"}
                  </span>
                </a>

                <a
                  href="tel:+201000000000"
                  className="group flex items-center gap-3"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />

                  <span
                    dir="ltr"
                    className="text-sm text-muted-foreground transition-colors group-hover:text-foreground"
                  >
                    {t.footer?.phone ||
                      "+20 100 000 0000"}
                  </span>
                </a>

                <a
                  href="mailto:info@citrineclinic.com"
                  className="group flex items-center gap-3"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />

                  <span className="break-all text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                    {t.footer?.email ||
                      "info@citrineclinic.com"}
                  </span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* ======================================================
              CTA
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
              delay: 0.15,
              ease: "easeOut",
            }}
            className="mt-14 flex flex-col gap-6 rounded-2xl border border-primary/15 bg-primary/[0.04] px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8"
          >
            <div>
              <p className="font-serif text-xl md:text-2xl text-foreground">
                {language === "en"
                  ? "Ready to start your journey?"
                  : "جاهز تبدأ رحلتك؟"}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {language === "en"
                  ? "Book a personalized consultation with our team."
                  : "احجز استشارتك المخصصة مع فريقنا."}
              </p>
            </div>

            <Link
              to="/contact-us"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span>
                {language === "en"
                  ? "Book Consultation"
                  : "احجز استشارة"}
              </span>

              <ArrowIcon
                className={`h-4 w-4 transition-transform duration-300 ${
                  isRTL
                    ? "group-hover:-translate-x-1"
                    : "group-hover:translate-x-1"
                }`}
              />
            </Link>
          </motion.div>

          {/* ======================================================
              BOTTOM
          ======================================================= */}

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center md:flex-row md:text-start">
            <p className="text-[11px] text-muted-foreground">
              {t.footer?.copyright ||
                `© ${new Date().getFullYear()} Citrine Clinic. ${
                  language === "en"
                    ? "All rights reserved."
                    : "جميع الحقوق محفوظة."
                }`}
            </p>

            <div className="flex items-center gap-5">
              <Link
                to="/privacy-policy"
                className="text-[11px] text-muted-foreground transition-colors hover:text-primary"
              >
                {t.footer?.privacy ||
                  (language === "en"
                    ? "Privacy Policy"
                    : "سياسة الخصوصية")}
              </Link>

              <Link
                to="/terms"
                className="text-[11px] text-muted-foreground transition-colors hover:text-primary"
              >
                {t.footer?.terms ||
                  (language === "en"
                    ? "Terms"
                    : "الشروط")}
              </Link>

              <button
                type="button"
                onClick={scrollToTop}
                className="group flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
                aria-label={
                  language === "en"
                    ? "Back to top"
                    : "العودة للأعلى"
                }
              >
                <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          BOTTOM DETAIL
      ========================================================= */}

      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </footer>
  );
};

export default Footer;