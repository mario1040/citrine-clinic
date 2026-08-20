import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Play, X, Quote, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

interface Testimonial {
  id: string;
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  quoteEn: string;
  quoteAr: string;
  thumbnail: string;
  videoId: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    nameEn: "Dr. Ibrahim Dohina",
    nameAr: "د. إبراهيم دوينة",
    roleEn: "Dentist",
    roleAr: "طبيب أسنان",
    quoteEn: "Tooth decay in children is one of the most common problems that parents encounter.",
    quoteAr: "تسوّس الأسنان عند الأطفال من أكتر المشاكل اللي بتقابل الأهالي.",
    thumbnail: "images/imagev1.png",
    videoId: "YGVa7jeKtWM",
  },
  {
    id: "2",
    nameEn: "Dr. Nahla Tarek",
    nameAr: "د. نهلة طارق",
    roleEn: "Dermatology & Aesthetics Specialist",
    roleAr: "أخصائية جلدية وتجميل",
    quoteEn: "Do you feel that your gums are very clear when you laugh? Let's talk about gummy smiles.",
    quoteAr: "بتحس إن اللثة باينة جدًا وأنت بتضحك؟ هنتكلم عن مشكلة الضحكة اللثوية.",
    thumbnail: "images/imagev2.png",
    videoId: "zGhyLCho6GY",
  },
  {
    id: "3",
    nameEn: "Dr. Nada Elkady",
    nameAr: "د. ندى القاضي",
    roleEn: "Plastic Surgeon",
    roleAr: "جراحة تجميل",
    quoteEn: "Plasma (PRP) sessions are considered one of the most powerful solutions to renew skin cells.",
    quoteAr: "جلسات البلازما (PRP) تعتبر من أقوى الحلول لتجديد خلايا البشرة بطريقة طبيعية.",
    thumbnail: "images/imagev3.png",
    videoId: "1M6QDXnFdiM",
  },
  {
    id: "4",
    nameEn: "Dr. Nahla Tarek",
    nameAr: "د. نهلة طارق",
    roleEn: "Dermatology & Aesthetics Specialist",
    roleAr: "أخصائية جلدية وتجميل",
    quoteEn: "How can you get rid of local fat without surgery? Let's talk about mesolipolysis.",
    quoteAr: "إزاي تتخلص من الدهون الموضعية من غير جراحة؟ هنتكلم عن تقنية الميزو ليبوليسيس.",
    thumbnail: "images/imagev4.png",
    videoId: "LUTk6oewth0",
  },
];

const VideoGallery = () => {
  const { language } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<Testimonial | null>(null);

  const isAr = language === "ar";

  return (
    <section className="py-24 relative bg-background overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-navy-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Creative Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? "قصص نجاح" : "Success Stories"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
            {isAr ? "شهادات " : "Video "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-500">
              {isAr ? "بالفيديو" : "Testimonials"}
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {isAr
              ? "استمع مباشرة من أطبائنا ومرضانا عن تجاربهم الملهمة ونصائحهم الطبية."
              : "Hear directly from our doctors and patients about their inspiring experiences and medical advice."}
          </p>
        </motion.div>

        {/* Cinematic Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`group cursor-pointer relative rounded-[2rem] overflow-hidden aspect-[3/4] bg-navy-900 shadow-xl hover:shadow-primary/20 transition-all duration-500 ${
                index % 2 !== 0 ? "lg:translate-y-8" : ""
              }`}
              onClick={() => setSelectedVideo(testimonial)}
            >
              {/* Image with slow zoom */}
              <img
                src={testimonial.thumbnail}
                alt={isAr ? testimonial.nameAr : testimonial.nameEn}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
              />

              {/* Dynamic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 group-hover:from-black via-black/50 transition-colors duration-500" />

              {/* Center Play Button with Ripple Effect */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative flex items-center justify-center">
                  {/* Ripple Rings */}
                  <div className="absolute inset-0 rounded-full border border-primary/50 animate-ping opacity-50" style={{ animationDuration: '3s' }} />
                  <div className="absolute inset-[-10px] rounded-full border border-primary/30 animate-ping opacity-30" style={{ animationDuration: '3s', animationDelay: '1s' }} />
                  
                  {/* Main Button */}
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transform transition-all duration-500 group-hover:bg-primary group-hover:scale-110 group-hover:border-primary">
                    <Play className="w-6 h-6 text-white ml-1 fill-white/20 group-hover:fill-white" />
                  </div>
                </div>
              </div>

              {/* Content Box (Glassmorphism inside the card) */}
              <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end transform transition-transform duration-500">
                <Quote className="w-8 h-8 text-primary/40 mb-3 transform -scale-x-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0" />
                
                <h3 className="text-white font-serif font-bold text-xl mb-1 group-hover:text-primary transition-colors">
                  {isAr ? testimonial.nameAr : testimonial.nameEn}
                </h3>
                
                <p className="text-primary-100/70 text-sm font-medium mb-3">
                  {isAr ? testimonial.roleAr : testimonial.roleEn}
                </p>
                
                {/* Expandable Quote */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                  <div className="overflow-hidden">
                    <p className="text-white/80 text-sm leading-relaxed pb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                      {isAr ? testimonial.quoteAr : testimonial.quoteEn}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cinematic Video Modal */}
      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-5xl p-0 bg-black/95 border-white/10 backdrop-blur-2xl shadow-2xl rounded-2xl overflow-hidden">
          <DialogTitle className="sr-only">
            {selectedVideo && (isAr ? selectedVideo.nameAr : selectedVideo.nameEn)}
          </DialogTitle>
          
          <div className="relative aspect-video w-full bg-black">
            {selectedVideo && (
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0`}
                title="Video testimonial"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
          
          {/* Close Button styled for cinematic mode */}
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-4 right-4 rtl:left-4 rtl:right-auto w-12 h-12 rounded-full bg-black/50 hover:bg-primary text-white backdrop-blur-md border border-white/10 flex items-center justify-center transition-all duration-300 z-50 hover:rotate-90 hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default VideoGallery;