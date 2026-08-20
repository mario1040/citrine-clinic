import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Award, ArrowUpRight, Sparkles } from "lucide-react";

const DoctorsSection = () => {
  const { t, language, isRTL } = useLanguage();

  const doctors = [
    {
      name: language === "en" ? "Dr. Sarah Al-Rashid" : "د. سارة الراشد",
      specialty: language === "en" ? "Plastic Surgery" : "الجراحة التجميلية",
      credentials: language === "en" ? "MD, FACS" : "دكتوراه في الطب، زمالة كلية الجراحين",
      // تم تغيير المسار ليعمل في الإنتاج (يمكنك تغييره إلى "/images/doctor1.png" لصورك المحلية)
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
      number: "01",
    },
    {
      name: language === "en" ? "Dr. Ahmed Hassan" : "د. أحمد حسن",
      specialty: language === "en" ? "Dermatology" : "طب الجلدية",
      credentials: language === "en" ? "MD, PhD" : "دكتوراه في الطب والأمراض الجلدية",
      // تم تغيير المسار ليعمل في الإنتاج
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
      number: "02",
    },
    {
      name: language === "en" ? "Dr. Layla Mahmoud" : "د. ليلى محمود",
      specialty: language === "en" ? "Dental Excellence" : "طب وتجميل الأسنان",
      credentials: language === "en" ? "DDS, MSc" : "ماجستير طب أسنان",
      // تم تغيير المسار ليعمل في الإنتاج
      image: "https://images.unsplash.com/photo-1594824436998-ef4ee8c4c3e8?auto=format&fit=crop&w=800&q=80",
      number: "03",
    },
  ];

  return (
    <section className="py-32 relative bg-background overflow-hidden">
      {/* إضاءات محيطية في الخلفية */}
      <div className="absolute top-1/4 left-0 w-[30rem] h-[30rem] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-navy-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* رأس القسم */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            <span className="tracking-widest uppercase">{language === "en" ? "Our Experts" : "نخبة الأطباء"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            <span className="text-foreground">{language === "en" ? "Meet Our " : "تعرف على "}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-400 to-primary">
              {language === "en" ? "Specialists" : "أطبائنا"}
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.doctors?.subtitle || (language === "en" ? "World-class professionals dedicated to enhancing your natural beauty." : "نخبة من الخبراء العالميين المكرسين لإبراز جمالك الطبيعي.")}
          </p>
        </motion.div>

        {/* شبكة الأطباء */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {doctors.map((doctor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
              // كسر التوازي: البطاقة الوسطى تنزل للأسفل قليلاً
              className={`group relative ${index === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="relative h-[480px] lg:h-[580px] rounded-[2.5rem] overflow-hidden bg-navy-900 shadow-xl group-hover:shadow-2xl transition-all duration-700">
                
                {/* الصورة وتأثير التقريب */}
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                
                {/* تدرج لوني داكن للقراءة */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 group-hover:from-black/95 transition-colors duration-500" />

                {/* نص عمودي فني (Editorial Text) */}
                <div className={`absolute top-8 ${isRTL ? 'right-6' : 'left-6'} opacity-50 text-white/50 font-serif font-black text-6xl tracking-tighter leading-none`}>
                  {doctor.number}
                </div>
                <div className={`absolute top-32 ${isRTL ? 'left-6' : 'right-6'} style-vertical-text`}>
                  <p className="text-primary/70 uppercase tracking-[0.3em] text-xs font-bold whitespace-nowrap transform -rotate-180" style={{ writingMode: 'vertical-rl' }}>
                    {doctor.specialty}
                  </p>
                </div>

                {/* صندوق المعلومات الزجاجي (يظهر التفاصيل عند الـ Hover) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 flex flex-col justify-end">
                  <div className="relative z-10 transform transition-transform duration-500 group-hover:-translate-y-2">
                    
                    <h3 className="text-2xl lg:text-3xl font-serif font-bold text-white mb-2">
                      {doctor.name}
                    </h3>
                    
                    <p className="text-primary font-medium text-sm lg:text-base mb-4">
                      {doctor.specialty}
                    </p>

                    {/* تفاصيل مخفية تظهر بذكاء (CSS Grid Trick) */}
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                      <div className="overflow-hidden flex flex-col gap-4 border-t border-white/10 pt-0 group-hover:pt-4 transition-all duration-500">
                        <div className="flex items-start gap-2">
                          <Award className="w-4 h-4 text-white/50 mt-1 shrink-0" />
                          <p className="text-white/70 text-sm leading-relaxed">
                            {doctor.credentials}
                          </p>
                        </div>
                        
                        {/* زر الحجز السريع */}
                        <button className="flex items-center gap-2 text-white hover:text-primary transition-colors mt-2 w-fit">
                          <span className="text-sm font-bold uppercase tracking-wider">
                            {language === "en" ? "Book Consultation" : "احجز استشارتك"}
                          </span>
                          <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;