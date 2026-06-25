import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  return (
    <section id="contact" className="py-12 md:py-12 bg-slate-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-teal-400/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-bold tracking-widest uppercase mb-4">
            Get in Touch
          </span>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">Contact Our Insurance Experts</h3>
          <p className="text-lg text-slate-600">
            Have questions or need a custom quote? Reach out to us, and our enterprise advisors will get back to you promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Mobile App Style Contact Options */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:hidden grid grid-cols-2 gap-3 mb-4"
          >
            <a href="tel:+919597928789" className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform">
              <div className="size-12 rounded-full bg-cyan-50 flex items-center justify-center">
                <Phone className="size-5 text-cyan-600" />
              </div>
              <div className="text-center">
                <span className="block text-[13px] font-bold text-slate-900">Call Us</span>
                <span className="block text-[10px] font-semibold text-slate-500 mt-0.5">Tap to dial</span>
              </div>
            </a>

            <a href="https://wa.me/919597928789" className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform">
              <div className="size-12 rounded-full bg-emerald-50 flex items-center justify-center">
                <MessageCircle className="size-5 text-emerald-600" />
              </div>
              <div className="text-center">
                <span className="block text-[13px] font-bold text-slate-900">WhatsApp</span>
                <span className="block text-[10px] font-semibold text-slate-500 mt-0.5">24/7 Support</span>
              </div>
            </a>

            <a href="mailto:contact@trustedinsurance.com" className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform">
              <div className="size-12 rounded-full bg-teal-50 flex items-center justify-center">
                <Mail className="size-5 text-teal-600" />
              </div>
              <div className="text-center">
                <span className="block text-[13px] font-bold text-slate-900">Email</span>
                <span className="block text-[10px] font-semibold text-slate-500 mt-0.5">Get a quote</span>
              </div>
            </a>

            <div className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform">
              <div className="size-12 rounded-full bg-blue-50 flex items-center justify-center">
                <MapPin className="size-5 text-blue-600" />
              </div>
              <div className="text-center">
                <span className="block text-[13px] font-bold text-slate-900">Locate Us</span>
                <span className="block text-[10px] font-semibold text-slate-500 mt-0.5">New York, NY</span>
              </div>
            </div>
          </motion.div>

          {/* Desktop Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="hidden md:block lg:col-span-1 space-y-8"
          >
            <div className="glass-card p-6 md:p-8 h-full">
              <h4 className="text-xl font-heading font-bold text-slate-900 mb-8">Contact Information</h4>
              
              <div className="space-y-8">
                <div className="flex gap-4 group">
                  <div className="size-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                    <MapPin className="size-6 text-blue-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-slate-900 mb-1">Corporate HQ</p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      123 Business Avenue, Suite 400<br />
                      Financial District<br />
                      New York, NY 10004
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="size-12 rounded-xl bg-cyan-50 flex items-center justify-center shrink-0 group-hover:bg-cyan-500 transition-colors duration-300">
                    <Phone className="size-6 text-cyan-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-slate-900 mb-1">Phone Number</p>
                    <p className="text-slate-600 text-sm">
                      <a href="tel:+919597928789" className="hover:text-cyan-600 transition-colors font-medium text-base">+91 95979 28789</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="size-12 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 group-hover:bg-teal-500 transition-colors duration-300">
                    <Mail className="size-6 text-teal-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-slate-900 mb-1">Email Address</p>
                    <p className="text-slate-600 text-sm break-all flex flex-col gap-1">
                      <a href="mailto:contact@trustedinsurance.com" className="hover:text-teal-600 transition-colors">contact@trustedinsurance.com</a>
                      <a href="mailto:support@trustedinsurance.com" className="hover:text-teal-600 transition-colors">support@trustedinsurance.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="size-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                    <Clock className="size-6 text-blue-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-slate-900 mb-1">Business Hours</p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Mon - Fri: 9:00 AM - 6:00 PM<br />
                      Sat - Sun: Closed<br />
                      <span className="font-medium text-blue-600">24/7 Digital Claim Support</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <form className="glass-card p-6 md:p-10">
              <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white/50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white/50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white/50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="insuranceType" className="block text-sm font-semibold text-slate-700 mb-2">Insurance Type</label>
                  <select 
                    id="insuranceType" 
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white/50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>Select a service...</option>
                    <option value="health">Health Insurance</option>
                    <option value="life">Life Insurance</option>
                    <option value="motor">Motor Insurance</option>
                    <option value="travel">Travel Insurance</option>
                    <option value="home">Home Insurance</option>
                    <option value="business">Business Insurance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full p-4 rounded-xl border border-slate-200 bg-white/50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full h-14 rounded-xl premium-gradient text-white font-bold hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                Send Message / Request Quote
              </button>
            </form>
          </motion.div>
        </div>

      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919597928789" 
        target="_blank" 
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 size-14 bg-emerald-500 text-white rounded-full items-center justify-center shadow-2xl hover:bg-emerald-600 hover:scale-110 transition-all duration-300 z-50 animate-bounce"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-7" />
      </a>
    </section>
  );
}

export default Contact;
