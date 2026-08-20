import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Globe,
  Sparkles,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { language, setLanguage, t, isRTL } = useLanguage();
  const location = useLocation();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  // ============================================================
  // SCROLL STATE
  // ============================================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ============================================================
  // NAVIGATION
  // ============================================================

  const navLinks = [
    {
      href: "/",
      label: t.nav.home,
    },
    {
      href: "/about-us",
      label: t.nav.about,
    },
    {
      href: "/services",
      label: t.nav.services,
    },
    {
      href: "/doctors",
      label: t.nav.doctors,
    },
    {
      href: "/contact-us",
      label: t.nav.contact,
    },
  ];

  // ============================================================
  // SERVICES CONTEXT
  // ============================================================

  const serviceContext = {
    "/services/plastic-surgery": {
      en: "Plastic Surgery",
      ar: "جراحة التجميل",
    },
    "/services/dermatology": {
      en: "Dermatology",
      ar: "الجلدية",
    },
    "/services/dental": {
      en: "Dental",
      ar: "الأسنان",
    },
  };

  const currentService =
    serviceContext[
      location.pathname as keyof typeof serviceContext
    ];

  const isInsideService =
    location.pathname.startsWith("/services/") &&
    location.pathname !== "/services";

  // ============================================================
  // ACTIVE STATE
  // ============================================================

  const isActive = (path: string) => {
    if (path === "/services") {
      return location.pathname === "/services" || isInsideService;
    }

    return location.pathname === path;
  };

  // ============================================================
  // LANGUAGE
  // ============================================================

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  // ============================================================
  // CLOSE MOBILE MENU
  // ============================================================

  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* ========================================================
          NAVBAR
      ========================================================= */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500",
          scrolled ? "pt-3" : "pt-4"
        )}
      >
        <motion.nav
          layout
          className={cn(
            "w-full max-w-7xl rounded-[1.5rem] transition-all duration-500",
            "border flex items-center justify-between",
            "px-4 sm:px-5 lg:px-6",
            scrolled
              ? [
                  "bg-background/85",
                  "backdrop-blur-2xl",
                  "border-primary/15",
                  "shadow-[0_12px_40px_rgba(0,0,0,0.10)]",
                  "py-2.5",
                ]
              : [
                  "bg-background/50",
                  "backdrop-blur-xl",
                  "border-border/40",
                  "shadow-sm",
                  "py-3",
                ]
          )}
        >
          {/* ====================================================
              LOGO
          ===================================================== */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div
              className={cn(
                "relative w-10 h-10 rounded-xl",
                "bg-primary/10 border border-primary/25",
                "flex items-center justify-center",
                "transition-all duration-300",
                "group-hover:bg-primary/15",
                "group-hover:border-primary/40",
                "group-hover:rotate-3"
              )}
            >
              <Sparkles className="w-4 h-4 text-primary" />

              <span className="absolute inset-0 rounded-xl border border-primary/0 group-hover:border-primary/20 transition-colors" />
            </div>

            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-xl font-serif font-bold tracking-tight">
                Citrine<span className="text-primary">.</span>
              </span>

              <span className="text-[8px] uppercase tracking-[0.28em] text-muted-foreground mt-1">
                {language === "en"
                  ? "Aesthetic & Care"
                  : "الجمال والعناية"}
              </span>
            </div>
          </Link>

          {/* ====================================================
              DESKTOP NAV
          ===================================================== */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="flex items-center gap-1 p-1.5 rounded-xl bg-muted/30 border border-border/40">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      "relative px-4 py-2.5 rounded-lg",
                      "text-[11px] font-medium tracking-[0.12em] uppercase",
                      "transition-colors duration-300",
                      active
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeNavbarPill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-lg bg-primary shadow-[0_5px_20px_rgba(212,175,55,0.22)]"
                      />
                    )}

                    <span className="relative z-10">
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* ==================================================
                CURRENT SERVICE CONTEXT
            =================================================== */}
            <AnimatePresence mode="wait">
              {isInsideService && currentService && (
                <motion.div
                  key={location.pathname}
                  initial={{
                    opacity: 0,
                    width: 0,
                    x: isRTL ? 8 : -8,
                  }}
                  animate={{
                    opacity: 1,
                    width: "auto",
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    width: 0,
                    x: isRTL ? 8 : -8,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-primary/15 bg-primary/[0.05]">
                    <span className="text-muted-foreground text-[10px]">
                      {isRTL ? "‹" : "›"}
                    </span>

                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(212,175,55,0.8)]" />

                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-primary whitespace-nowrap">
                      {language === "en"
                        ? currentService.en
                        : currentService.ar}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ====================================================
              DESKTOP ACTIONS
          ===================================================== */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Language */}
            <button
              onClick={toggleLanguage}
              className={cn(
                "flex items-center gap-2",
                "px-3.5 py-2.5 rounded-xl",
                "border border-border/60 bg-card/40",
                "hover:border-primary/30 hover:bg-primary/5",
                "transition-all duration-300 group"
              )}
              aria-label="Change language"
            >
              <Globe className="w-3.5 h-3.5 text-primary transition-transform duration-300 group-hover:rotate-45" />

              <span className="text-[10px] font-bold tracking-wider">
                {language === "en" ? "عربي" : "EN"}
              </span>
            </button>

            {/* Login */}
            <Link
              to="/login"
              className={cn(
                "relative overflow-hidden",
                "px-5 py-2.5 rounded-xl",
                "bg-primary text-primary-foreground",
                "text-[10px] font-bold tracking-[0.14em] uppercase",
                "shadow-[0_5px_20px_rgba(212,175,55,0.20)]",
                "hover:shadow-[0_8px_28px_rgba(212,175,55,0.30)]",
                "hover:-translate-y-0.5",
                "transition-all duration-300"
              )}
            >
              {t.nav.login}
            </Link>
          </div>

          {/* ====================================================
              MOBILE ACTIONS
          ===================================================== */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="px-3 py-2 rounded-xl border border-border/50 bg-card/60 text-[10px] font-bold"
              aria-label="Change language"
            >
              {language === "en" ? "ع" : "EN"}
            </button>

            <button
              onClick={() => setIsOpen(true)}
              className={cn(
                "w-10 h-10 rounded-xl",
                "bg-card/70 border border-border/60",
                "flex items-center justify-center",
                "hover:text-primary hover:border-primary/30",
                "transition-colors"
              )}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* ========================================================
          MOBILE MENU
      ========================================================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/95 backdrop-blur-2xl"
              onClick={closeMobileMenu}
            />

            <motion.div
              initial={{
                opacity: 0,
                y: -20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
              transition={{
                duration: 0.35,
              }}
              className="relative h-full flex flex-col p-6 sm:p-8"
            >
              {/* =================================================
                  MOBILE HEADER
              ================================================== */}
              <div className="flex items-center justify-between">
                <Link
                  to="/"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>

                  <span className="text-2xl font-serif font-bold">
                    Citrine<span className="text-primary">.</span>
                  </span>
                </Link>

                <button
                  onClick={closeMobileMenu}
                  className="w-11 h-11 rounded-xl border border-border/60 bg-card/50 flex items-center justify-center hover:text-primary hover:border-primary/30 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* =================================================
                  CURRENT SERVICE BREADCRUMB
              ================================================== */}
              {isInsideService && currentService && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.1,
                  }}
                  className="mt-10"
                >
                  <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-primary/5 border border-primary/15">
                    <span className="text-xs text-muted-foreground">
                      {t.nav.services}
                    </span>

                    <ArrowIcon className="w-3 h-3 text-primary" />

                    <span className="text-xs font-semibold text-primary">
                      {language === "en"
                        ? currentService.en
                        : currentService.ar}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* =================================================
                  MOBILE NAV LINKS
              ================================================== */}
              <div className="flex-1 flex flex-col justify-center gap-3">
                {navLinks.map((link, index) => {
                  const active = isActive(link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={{
                        opacity: 0,
                        x: isRTL ? 20 : -20,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: 0.08 + index * 0.07,
                      }}
                    >
                      <Link
                        to={link.href}
                        onClick={closeMobileMenu}
                        className={cn(
                          "flex items-center justify-between",
                          "px-5 py-4 rounded-2xl",
                          "border transition-all duration-300",
                          active
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-transparent hover:border-border/60 hover:bg-muted/30 text-foreground/70 hover:text-foreground"
                        )}
                      >
                        <span className="text-2xl sm:text-3xl font-serif">
                          {link.label}
                        </span>

                        {active && (
                          <motion.div
                            initial={{
                              opacity: 0,
                              x: isRTL ? -8 : 8,
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                            }}
                          >
                            <ArrowIcon className="w-5 h-5" />
                          </motion.div>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* =================================================
                  MOBILE FOOTER ACTIONS
              ================================================== */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.45,
                }}
                className="space-y-3"
              >
                <Link
                  to="/contact-us"
                  onClick={closeMobileMenu}
                  className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-center text-sm tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  {language === "en"
                    ? "Book Consultation"
                    : "احجز استشارة"}

                  <ArrowIcon className="w-4 h-4" />
                </Link>

                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="w-full py-3.5 rounded-xl border border-border text-foreground font-bold text-center text-sm tracking-wider uppercase hover:bg-muted/30 transition-colors block"
                >
                  {t.nav.login}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;