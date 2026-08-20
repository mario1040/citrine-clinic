import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";

const ServicesSection = () => {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const services = [
    {
      title: t.services.plasticSurgery.title,
      description: t.services.plasticSurgery.description,
      href: "/services/plastic-surgery",
      // تم تغيير المسار ليعمل في الإنتاج أو استخدام رابط خارجي
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: t.services.dermatology.title,
      description: t.services.dermatology.description,
      href: "/services/dermatology",
      // تم تغيير المسار ليعمل في الإنتاج أو استخدام رابط خارجي
      image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: t.services.dental.title,
      description: t.services.dental.description,
      href: "/services/dental",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }, // Custom smooth spring-like easing
    },
  };

  return (
    <section className="py-32 relative bg-background overflow-hidden">
      {/* --- Ambient Background Effects --- */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-navy-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header with Creative Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24 flex flex-col items-center"
        >
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{t.services.badge || "Our Expertise"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 tracking-tight">
            <span className="text-foreground">{t.services.title.split(' ')[0]} </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-400 to-primary">
              {t.services.title.split(' ').slice(1).join(' ')}
            </span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Services Grid - Staggered Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 items-center"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              // تطبيق إزاحة عمودية للعنصر الأوسط لكسر النمط التقليدي (Staggered Layout)
              className={index === 1 ? "md:translate-y-12" : ""}
            >
              <Link
                to={service.href}
                className="group relative block h-[450px] lg:h-[550px] rounded-[2.5rem] overflow-hidden bg-navy-900 shadow-xl hover:shadow-2xl transition-all duration-700"
              >
                {/* Background Image with Slow Parallax/Zoom */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />
                  {/* Subtle Dark Overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700" />
                </div>

                {/* Glassmorphism Floating Content Box */}
                <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8">
                  <div className="relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 lg:p-8 transition-all duration-500 transform group-hover:-translate-y-2 group-hover:bg-white/15 group-hover:border-white/30">
                    
                    {/* Gold Accent Line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <h3 className="text-2xl lg:text-3xl font-serif font-bold text-white mb-2">
                      {service.title}
                    </h3>

                    {/* Expandable Description (CSS Grid Trick for smooth height animation) */}
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                      <div className="overflow-hidden">
                        <p className="text-white/80 text-sm lg:text-base leading-relaxed pt-2 pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Animated CTA */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-10deg]">
                        <ArrowIcon className="w-5 h-5 text-white transform transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </div>
                      <span className="text-sm font-semibold tracking-wider text-white uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                        {t.services.learnMore}
                      </span>
                    </div>

                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;