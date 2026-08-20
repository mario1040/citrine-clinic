import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Sparkles, ArrowRight, ArrowLeft, Tag } from "lucide-react";

const OffersSection = () => {
  const { t, language, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const offers = [
    {
      number: "01",
      title: language === "en" ? "Summer Glow Package" : "باقة توهج الصيف",
      description: language === "en" 
        ? "Complete skin rejuvenation with HydraFacial + LED therapy" 
        : "تجديد البشرة الكامل مع هيدرا فيشل + العلاج بالضوء",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=1000&fit=crop",
      tag: language === "en" ? "Save 30%" : "خصم ٣٠٪",
    },
    {
      number: "02",
      title: language === "en" ? "Smile Makeover" : "تجميل الابتسامة",
      description: language === "en" 
        ? "Premium veneers with complimentary whitening treatment" 
        : "قشور الأسنان الفاخرة مع تبييض مجاني",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=1000&fit=crop",
      tag: language === "en" ? "Limited Time" : "لفترة محدودة",
    },
  ];

  return (
    <section className="py-32 relative bg-background overflow-hidden">
      {/* --- إضاءات خلفية فاخرة --- */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute -left-40 top-40 w-96 h-96 bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* --- رأس القسم (Section Header) --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
            <Tag className="w-4 h-4" />
            <span className="tracking-wider uppercase">{language === "en" ? "VIP Offers" : "عروض حصرية"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold mb-6">
            <span className="text-foreground">{language === "en" ? "Exclusive " : "عروضنا "}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-400 to-primary">
              {language === "en" ? "Privileges" : "المميزة"}
            </span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg md:text-xl">
            {t.offers?.subtitle || (language === "en" ? "Elevate your beauty with our carefully curated seasonal packages." : "ارتقِ بجمالك مع باقاتنا الموسمية المصممة بعناية فائقة.")}
          </p>
        </motion.div>

        {/* --- شبكة العروض غير التقليدية --- */}
        <div className="flex flex-col gap-32 lg:gap-40">
          {offers.map((offer, index) => {
            // عكس الاتجاه لكل عنصر لكسر الملل البصري
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-10 lg:gap-0 group`}
              >
                
                {/* 1. الأرقام الشبحية العملاقة في الخلفية */}
                <div 
                  className={`absolute top-[-10%] ${isEven ? "right-[10%]" : "left-[10%]"} text-[15rem] md:text-[20rem] font-serif font-bold leading-none pointer-events-none z-0 transition-transform duration-1000 group-hover:scale-110 group-hover:-translate-y-5`}
                  style={{
                    WebkitTextStroke: "2px rgba(212, 175, 55, 0.15)", // لون ذهبي مفرغ
                    color: "transparent",
                  }}
                >
                  {offer.number}
                </div>

                {/* 2. الصورة بالشكل المعماري (Arch Shape) */}
                <div className={`relative w-full lg:w-1/2 z-10 flex ${isEven ? "justify-start" : "justify-end"} px-4 lg:px-12`}>
                  <div className="relative w-full max-w-md aspect-[3/4] rounded-[100px] rounded-b-[40px] overflow-hidden shadow-2xl border-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-700">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                    />
                    {/* طبقة تظليل ناعمة */}
                    <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-transparent transition-colors duration-700" />
                  </div>
                  
                  {/* شارة الخصم العائمة */}
                  <div className={`absolute top-12 ${isEven ? "-right-4 lg:right-4" : "-left-4 lg:left-4"} bg-primary text-white text-sm font-bold px-6 py-3 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] transform rotate-12 group-hover:rotate-0 transition-all duration-500 z-20`}>
                    {offer.tag}
                  </div>
                </div>

                {/* 3. صندوق المحتوى الزجاجي (Floating Glassmorphism Box) */}
                <div className={`relative w-full lg:w-[55%] z-20 ${isEven ? "lg:-ml-24" : "lg:-mr-24"} mt-[-50px] lg:mt-0 px-4`}>
                  <div className="bg-navy-900/70 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl transform transition-all duration-700 group-hover:-translate-y-4 group-hover:shadow-primary/10 group-hover:border-primary/30">
                    
                    <div className="flex items-center gap-4 mb-6">
                      <Sparkles className="w-6 h-6 text-primary" />
                      <span className="text-primary tracking-widest font-medium text-sm uppercase">
                        Offer {offer.number}
                      </span>
                    </div>

                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 leading-tight">
                      {offer.title}
                    </h3>
                    
                    <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10">
                      {offer.description}
                    </p>

                    {/* زر الحجز التفاعلي */}
                    <button className="group/btn relative inline-flex items-center gap-4 px-8 py-4 bg-transparent overflow-hidden rounded-full">
                      <div className="absolute inset-0 bg-primary/20 transition-transform duration-500 ease-out translate-y-full group-hover/btn:translate-y-0" />
                      <div className="absolute inset-0 border border-primary/50 rounded-full" />
                      <span className="relative text-white font-semibold tracking-wide uppercase text-sm">
                        {language === "en" ? "Claim Offer" : "احصل على العرض"}
                      </span>
                      <div className="relative w-10 h-10 rounded-full bg-primary flex items-center justify-center transform transition-transform duration-500 group-hover/btn:rotate-45 group-hover/btn:scale-110">
                        <ArrowIcon className="w-5 h-5 text-white" />
                      </div>
                    </button>
                    
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;