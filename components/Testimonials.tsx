import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Business Owner",
      image: "https://picsum.photos/seed/sarah/200/200",
      content: "The team made finding the right business insurance incredibly easy. Their enterprise experts guided me through complex policies and found better coverage at a lower rate.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Father of two",
      image: "https://picsum.photos/seed/michael/200/200",
      content: "When I needed to claim my health insurance during an emergency, their 24/7 support team was a lifesaver. The claim was settled instantly within 48 hours without any hassle.",
      rating: 5,
    },
    {
      name: "Emma Thompson",
      role: "Homeowner",
      image: "https://picsum.photos/seed/emma/200/200",
      content: "Transparent, honest, and highly professional. They helped me compare multiple home insurance plans and picked the one that perfectly suited my needs.",
      rating: 5,
    },
    {
      name: "David Wilson",
      role: "Freelancer",
      image: "https://picsum.photos/seed/david/200/200",
      content: "As an independent contractor, getting the right coverage was daunting. They simplified the whole process and gave me a plan that fits my exact needs and budget.",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "Restaurant Owner",
      image: "https://picsum.photos/seed/priya/200/200",
      content: "They handled our property insurance claim with such speed and professionalism. I couldn't be happier with their service during a stressful time.",
      rating: 5,
    }
  ];

  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [maxIndex, setMaxIndex] = useState(0);

  // Calculate max index based on items per view
  useEffect(() => {
    const handleResize = () => {
      if (!scrollRef.current) return;
      const containerWidth = scrollRef.current.clientWidth;
      const scrollWidth = scrollRef.current.scrollWidth;
      const slideWidth = scrollWidth / testimonials.length;
      
      // How many items fit in the container
      let itemsPerView = 1;
      if (slideWidth > 0) {
        itemsPerView = Math.round(containerWidth / slideWidth);
      }
      let newMaxIndex = Math.max(0, testimonials.length - itemsPerView);
      if (isNaN(newMaxIndex)) {
        newMaxIndex = 0;
      }
      setMaxIndex(newMaxIndex);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [testimonials.length]);

  const scrollToIndex = useCallback((index: number) => {
    if (!scrollRef.current) return;
    const safeIndex = Math.min(Math.max(0, index), maxIndex);
    const scrollContainer = scrollRef.current;
    const slideWidth = scrollContainer.scrollWidth / testimonials.length;
    
    scrollContainer.scrollTo({
      left: slideWidth * safeIndex,
      behavior: 'smooth'
    });
    setCurrentIndex(safeIndex);
  }, [maxIndex, testimonials.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = prev >= maxIndex ? 0 : prev + 1;
      scrollToIndex(next);
      return next;
    });
  }, [maxIndex, scrollToIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const next = prev <= 0 ? maxIndex : prev - 1;
      scrollToIndex(next);
      return next;
    });
  };

  // Update current index on manual scroll
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollContainer = scrollRef.current;
    const slideWidth = scrollContainer.scrollWidth / testimonials.length;
    const newIndex = Math.round(scrollContainer.scrollLeft / slideWidth);
    setCurrentIndex(newIndex);
  };

  // Auto scroll
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        nextSlide();
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isHovered, nextSlide]);

  return (
    <section id="testimonials" className="py-10 md:py-12 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-40 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-bold tracking-widest uppercase mb-4">
            Client Reviews
          </span>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">What Our Clients Say</h3>
          <p className="text-lg text-slate-600">
            Don't just take our word for it. Here's what our satisfied clients have to say about our premium services and support.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm size-12 md:size-14 rounded-full shadow-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:text-blue-600 hover:bg-white hover:scale-110 transition-all z-20 -ml-4 md:-ml-7"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="size-6" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm size-12 md:size-14 rounded-full shadow-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:text-blue-600 hover:bg-white hover:scale-110 transition-all z-20 -mr-4 md:-mr-7"
            aria-label="Next testimonial"
          >
            <ChevronRight className="size-6" />
          </button>

          {/* Slider Container */}
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 md:gap-6 pb-8 pt-4 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial, idx) => (
              <div 
                key={idx} 
                className="w-[85vw] sm:w-[calc(100%-16px)] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start"
              >
                <div className="glass-card p-5 md:p-10 relative h-full flex flex-col group hover:-translate-y-2 transition-transform duration-300">
                  <div className="flex gap-1 mb-3 md:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="size-3.5 md:size-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 leading-relaxed italic mb-4 md:mb-8 relative z-10 grow text-sm md:text-lg">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3 md:gap-4 mt-auto">
                    <div className="relative size-10 md:size-14 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0">
                      <img src={testimonial.image} alt={testimonial.name} className="object-cover w-full h-full" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-slate-900 text-[13px] md:text-base leading-tight">{testimonial.name}</h4>
                      <p className="text-[11px] md:text-sm font-medium text-blue-600 mt-0.5">{testimonial.role}</p>
                    </div>
                  </div>
                  
                  {/* Quote mark decoration */}
                  <div className="absolute top-4 right-4 md:top-6 md:right-6 text-blue-500/10 z-0 group-hover:text-blue-500/20 transition-colors duration-300">
                    <svg className="size-12 md:size-20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {[...Array(maxIndex + 1)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? "bg-cyan-500 w-10" : "bg-slate-300 w-2.5 hover:bg-slate-400"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
