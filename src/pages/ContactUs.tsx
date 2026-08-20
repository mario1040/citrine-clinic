import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useForm } from "react-hook-form";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

/* ============================================================
   TYPES
============================================================ */

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/* ============================================================
   PAGE
============================================================ */

const ContactUs = () => {
  const { t, language, isRTL } = useLanguage();

  const formSectionRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  /* ==========================================================
     PARALLAX
  ========================================================== */

  const { scrollYProgress } = useScroll({
    target: formSectionRef,
    offset: ["start end", "end start"],
  });

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 80]
  );

  /* ==========================================================
     DATA
  ========================================================== */

  const phone =
    t.footer?.phone || "+20 100 000 0000";

  const email =
    t.footer?.email || "info@citrineclinic.com";

  const address =
    t.footer?.address ||
    "El-Gomhoria St, Mansoura, Egypt";

  const specialties = [
    {
      en: "Plastic Surgery",
      ar: "جراحة التجميل",
      href: "/services/plastic-surgery",
    },
    {
      en: "Dermatology",
      ar: "الجلدية",
      href: "/services/dermatology",
    },
    {
      en: "Dental Care",
      ar: "طب الأسنان",
      href: "/services/dental",
    },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title:
        language === "en"
          ? "Visit Us"
          : "زورونا",
      value: address,
      detail:
        language === "en"
          ? "Citrine Clinic · Mansoura Branch"
          : "عيادة Citrine · فرع المنصورة",
      href: "https://www.google.com/maps/search/?api=1&query=Citrine+Clinic+Mansoura",
      external: true,
    },
    {
      icon: Phone,
      title:
        language === "en"
          ? "Call Us"
          : "اتصل بنا",
      value: phone,
      detail:
        language === "en"
          ? "Sun – Thu · 9AM – 8PM"
          : "الأحد – الخميس · 9 ص – 8 م",
      href: `tel:${phone.replace(/\s/g, "")}`,
      external: true,
    },
    {
      icon: Mail,
      title:
        language === "en"
          ? "Email Us"
          : "راسلنا",
      value: email,
      detail:
        language === "en"
          ? "We usually reply within 24 hours"
          : "نرد عادةً خلال 24 ساعة",
      href: `mailto:${email}`,
      external: true,
    },
    {
      icon: Clock,
      title:
        language === "en"
          ? "Working Hours"
          : "ساعات العمل",
      value:
        language === "en"
          ? "Sun – Thu · 9AM – 8PM"
          : "الأحد – الخميس · 9 ص – 8 م",
      detail:
        language === "en"
          ? "Friday & Saturday · Closed"
          : "الجمعة والسبت · مغلق",
      href: "#working-hours",
      external: false,
    },
  ];

  /* ==========================================================
     FORM
  ========================================================== */

  const onSubmit = async (data: ContactFormData) => {
    console.log("Contact form submission:", data);

    toast.success(
      language === "en"
        ? "Your message has been sent successfully."
        : "تم إرسال رسالتك بنجاح."
    );

    reset();
  };

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* ========================================================
          HERO
      ========================================================= */}

      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-24">
        {/* Ambient Glow */}
        <motion.div
          style={{ y: glowY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-0 start-[-10%] h-[28rem] w-[28rem] rounded-full bg-primary/[0.06] blur-[120px]" />

          <div className="absolute top-16 end-[-8%] h-[24rem] w-[24rem] rounded-full bg-primary/[0.045] blur-[110px]" />

          <div className="absolute bottom-[-10rem] left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-primary/[0.03] blur-[100px]" />
        </motion.div>

        {/* Decorative vertical line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 start-[8%] hidden xl:block w-px bg-gradient-to-b from-transparent via-border to-transparent"
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Eyebrow */}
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
              }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />

              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-primary">
                {language === "en"
                  ? "Get in Touch"
                  : "تواصل معنا"}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              className="mt-7 font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02]"
            >
              {language === "en" ? (
                <>
                  Let’s begin your
                  <br />
                  <span className="italic gold-text">
                    Citrine journey.
                  </span>
                </>
              ) : (
                <>
                  لنبدأ
                  <br />
                  <span className="italic gold-text">
                    رحلتك مع سيترين.
                  </span>
                </>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground"
            >
              {language === "en"
                ? "Tell us what you are looking for and our team will help you find the right next step."
                : "أخبرنا بما تبحث عنه وسيساعدك فريقنا في اختيار الخطوة المناسبة لك."}
            </motion.p>

            {/* Specialty Pills */}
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
                delay: 0.35,
              }}
              className="mt-8 flex flex-wrap justify-center gap-2"
            >
              {specialties.map((specialty) => (
                <Link
                  key={specialty.href}
                  to={specialty.href}
                  className="group rounded-full border border-border bg-card/50 px-4 py-2 text-xs text-muted-foreground transition-all duration-300 hover:border-primary/35 hover:bg-primary/5 hover:text-foreground"
                >
                  {language === "en"
                    ? specialty.en
                    : specialty.ar}
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN CONTACT SECTION
      ========================================================= */}

      <section
        ref={formSectionRef}
        className="relative pb-24 lg:pb-28"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-7 lg:gap-9 max-w-6xl mx-auto">
            {/* ==================================================
                FORM
            =================================================== */}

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
                margin: "-70px",
              }}
              transition={{
                duration: 0.7,
              }}
              className="luxury-card p-7 md:p-9 lg:p-10"
            >
              {/* Form intro */}
              <div className="mb-8">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-primary" />

                  <span className="text-[10px] uppercase tracking-[0.25em] text-primary">
                    {language === "en"
                      ? "Send a Message"
                      : "أرسل رسالة"}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl md:text-4xl font-semibold leading-tight">
                  {language === "en"
                    ? "Tell us how we can help."
                    : "أخبرنا كيف يمكننا مساعدتك."}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {language === "en"
                    ? "Complete the form and our team will get back to you as soon as possible."
                    : "املأ النموذج وسيتواصل معك فريقنا في أقرب وقت ممكن."}
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* Name */}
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
                    duration: 0.5,
                  }}
                >
                  <label className="mb-2 block text-sm font-medium">
                    {t.contact?.form?.name ||
                      (language === "en"
                        ? "Full Name"
                        : "الاسم الكامل")}
                  </label>

                  <Input
                    {...register("name", {
                      required: true,
                    })}
                    className="h-13 rounded-xl border-border bg-background/70 px-4 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-primary/10"
                    placeholder={
                      language === "en"
                        ? "Your full name"
                        : "اسمك بالكامل"
                    }
                  />

                  {errors.name && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {language === "en"
                        ? "Please enter your name."
                        : "من فضلك أدخل اسمك."}
                    </p>
                  )}
                </motion.div>

                {/* Email + Phone */}
                <div className="grid md:grid-cols-2 gap-5">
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
                      duration: 0.5,
                    }}
                  >
                    <label className="mb-2 block text-sm font-medium">
                      {t.contact?.form?.email ||
                        (language === "en"
                          ? "Email Address"
                          : "البريد الإلكتروني")}
                    </label>

                    <Input
                      type="email"
                      {...register("email", {
                        required: true,
                      })}
                      className="h-13 rounded-xl border-border bg-background/70 px-4 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-primary/10"
                      placeholder="you@example.com"
                    />

                    {errors.email && (
                      <p className="mt-1.5 text-xs text-destructive">
                        {language === "en"
                          ? "Please enter your email."
                          : "من فضلك أدخل بريدك الإلكتروني."}
                      </p>
                    )}
                  </motion.div>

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
                      duration: 0.5,
                      delay: 0.05,
                    }}
                  >
                    <label className="mb-2 block text-sm font-medium">
                      {t.contact?.form?.phone ||
                        (language === "en"
                          ? "Phone Number"
                          : "رقم الهاتف")}
                    </label>

                    <Input
                      type="tel"
                      {...register("phone")}
                      className="h-13 rounded-xl border-border bg-background/70 px-4 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-primary/10"
                      placeholder="+20 100 000 0000"
                    />
                  </motion.div>
                </div>

                {/* Message */}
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
                    duration: 0.5,
                    delay: 0.1,
                  }}
                >
                  <label className="mb-2 block text-sm font-medium">
                    {t.contact?.form?.message ||
                      (language === "en"
                        ? "Your Message"
                        : "رسالتك")}
                  </label>

                  <Textarea
                    {...register("message", {
                      required: true,
                    })}
                    rows={6}
                    className="resize-none rounded-xl border-border bg-background/70 px-4 py-4 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-primary/10"
                    placeholder={
                      language === "en"
                        ? "Tell us about your inquiry..."
                        : "اكتب لنا تفاصيل استفسارك..."
                    }
                  />

                  {errors.message && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {language === "en"
                        ? "Please enter your message."
                        : "من فضلك اكتب رسالتك."}
                    </p>
                  )}
                </motion.div>

                {/* Submit */}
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
                    duration: 0.5,
                    delay: 0.15,
                  }}
                >
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="group h-13 w-full rounded-xl bg-primary text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <span>
                      {isSubmitting
                        ? language === "en"
                          ? "Sending..."
                          : "جاري الإرسال..."
                        : t.contact?.form?.submit ||
                          (language === "en"
                            ? "Send Message"
                            : "إرسال الرسالة")}
                    </span>

                    {!isSubmitting && (
                      <Send
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isRTL
                            ? "group-hover:-translate-x-1"
                            : "group-hover:translate-x-1"
                        }`}
                      />
                    )}
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            {/* ==================================================
                INFO SIDE
            =================================================== */}

            <div className="flex flex-col gap-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{
                      opacity: 0,
                      x: isRTL ? -25 : 25,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                      margin: "-50px",
                    }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.06,
                    }}
                  >
                    <a
                      href={item.href}
                      target={
                        item.external ? "_blank" : undefined
                      }
                      rel={
                        item.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group luxury-card flex items-start gap-4 p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/5 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <p className="text-[10px] uppercase tracking-[0.18em] text-primary">
                            {item.title}
                          </p>

                          <ArrowUpRight className="h-4 w-4 shrink-0 text-primary opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0" />
                        </div>

                        <p className="mt-2 text-sm md:text-base font-medium text-foreground break-words">
                          {item.value}
                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </a>
                  </motion.div>
                );
              })}

              {/* ==================================================
                  DIRECT CONTACT CTA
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
                  delay: 0.2,
                }}
                className="luxury-card relative overflow-hidden p-6 md:p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -end-16 h-32 w-32 rounded-full bg-primary/10 blur-2xl"
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-primary">
                    <Sparkles className="h-4 w-4" />

                    <span className="text-[10px] uppercase tracking-[0.18em]">
                      {language === "en"
                        ? "Quick Contact"
                        : "تواصل سريع"}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold">
                    {language === "en"
                      ? "Need a quick answer?"
                      : "تحتاج إجابة سريعة؟"}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {language === "en"
                      ? "For appointments or quick questions, speak directly with our team."
                      : "للحجوزات أو الاستفسارات السريعة، تحدث مباشرة مع فريقنا."}
                  </p>

                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary"
                  >
                    <Phone className="h-4 w-4" />

                    <span>
                      {language === "en"
                        ? "Call Now"
                        : "اتصل الآن"}
                    </span>

                    {isRTL ? (
                      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    ) : (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    )}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ======================================================
              LOCATION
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
              margin: "-60px",
            }}
            transition={{
              duration: 0.7,
            }}
            className="mt-8"
          >
            <div className="luxury-card overflow-hidden p-0">
              {/* Map Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border px-5 md:px-7 py-5">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />

                    <span className="text-[10px] uppercase tracking-[0.2em] text-primary">
                      {language === "en"
                        ? "Find Us"
                        : "موقعنا"}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold">
                    {language === "en"
                      ? "Citrine Clinic — Mansoura"
                      : "عيادة Citrine — المنصورة"}
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {address}
                  </p>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Citrine+Clinic+Mansoura"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  <span>
                    {language === "en"
                      ? "Open in Maps"
                      : "افتح في الخريطة"}
                  </span>

                  {isRTL ? (
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  ) : (
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  )}
                </a>
              </div>

              {/* Map */}
              <div className="h-[300px] md:h-[360px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d854.648208092353!2d31.355781841912716!3d31.037591934035294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f79dbb7fc9f771%3A0x935974bfada068f9!2sCitrine%20Clinic%20-%20Mansoura%20Branch!5e0!3m2!1sen!2seg!4v1768313146397!5m2!1sen!2seg"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title={
                    language === "en"
                      ? "Citrine Clinic location"
                      : "موقع عيادة Citrine"
                  }
                />
              </div>
            </div>
          </motion.div>

          {/* ======================================================
              TRUST LINE
          ======================================================= */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              {language === "en"
                ? "Personalized consultations"
                : "استشارات مخصصة"}
            </span>

            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              {language === "en"
                ? "Specialist care"
                : "رعاية متخصصة"}
            </span>

            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              {language === "en"
                ? "Comfort-focused experience"
                : "تجربة مريحة"}
            </span>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;