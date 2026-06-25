"use client";

import { motion } from "motion/react";
import { ShieldCheck, ArrowRight, Users, HeadphonesIcon, ClipboardCheck } from "lucide-react";
import mobileBannerImg from "../assets/mobile-banner.webp";
import desktopBannerImg from "../assets/desktop-banner.webp";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-2 md:pb-8 lg:pt-24 lg:pb-12 bg-[#f8fbff]">
      {/* Background with abstract shapes */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8fbff] to-white -z-10" />
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-blue-100/40 rounded-full blur-[120px] -z-10 transform translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-10 w-[40vw] h-[40vw] bg-blue-50/50 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Mobile Hero Card */}
        <div className="md:hidden relative rounded-[1.5rem] overflow-hidden min-h-[300px] mb-2 shadow-sm bg-[#0062E0]">
          {/* Image Background Layer */}
          <img
            src={mobileBannerImg}
            alt="Insurance Banner"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
          
          {/* Text Layer */}
          <div className="absolute inset-0 z-10 p-6 sm:p-8 max-w-[65%] flex flex-col justify-center">
            <h1 className="text-[20px] sm:text-[22px] font-extrabold text-white mb-3 leading-[1.2] tracking-tight">
              Protection today<br/>Peace of mind<br/>tomorrow
            </h1>
            <p className="text-white/90 text-[11px] sm:text-[12px] mb-6 leading-[1.4] font-medium">
              Plans that protect what<br/>matters most.
            </p>
            <a href="#plans" className="self-start inline-flex items-center justify-center h-9 px-4 rounded-[10px] bg-white text-slate-900 font-bold text-[11px] hover:bg-slate-50 transition-colors gap-1.5 shadow-sm">
              Explore Plans <ArrowRight className="size-3.5 text-slate-700" strokeWidth={2.5} />
            </a>
          </div>
        </div>

        {/* Desktop Hero Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hidden md:block relative rounded-[2rem] overflow-hidden min-h-[450px] lg:min-h-[550px] shadow-sm bg-[#0062E0]"
        >
          {/* Image Background Layer */}
          <img
            src={desktopBannerImg}
            alt="Insurance Banner Desktop"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
          
          {/* Text Layer */}
          <div className="absolute inset-0 z-10 flex flex-col justify-center p-10 lg:p-16 max-w-[55%]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100/50 text-emerald-600 text-sm font-semibold mb-8 w-max shadow-sm">
              <ShieldCheck className="size-4" />
              Trusted by 1M+ Customers
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-[3.5rem] font-heading font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.15]">
              Protection Today, <br />
              <span className="text-blue-600">Peace of Mind Tomorrow</span>
            </h1>
            
            <p className="text-base lg:text-lg text-slate-600 mb-10 max-w-md leading-relaxed font-medium">
              Plans that care for you and your loved ones. <br />
              Simple, Reliable and Hassle-free Insurance.
            </p>
            
            <div className="flex flex-row gap-4">
              <a href="#plans" className="inline-flex items-center justify-center h-14 px-8 rounded-[14px] bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 transition-all duration-300">
                Explore Plans
              </a>
              <a href="#quote" className="inline-flex items-center justify-center h-14 px-8 rounded-[14px] bg-white border border-slate-200 text-slate-800 font-bold hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 shadow-sm">
                Get a Quote
              </a>
            </div>
          </div>
        </motion.div>

        {/* Desktop Trust Badges row */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/60 mt-12 lg:mt-16 bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 shadow-sm">
          
          <div className="flex items-center justify-center lg:justify-start gap-4 pt-6 lg:pt-0 sm:px-4 xl:px-8">
            <Users className="size-8 text-blue-500 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="font-bold text-slate-900 text-sm">Trusted by 1M+</p>
              <p className="text-xs text-slate-500 mt-0.5">Happy Customers</p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-4 pt-6 lg:pt-0 sm:px-4 xl:px-8 border-t lg:border-t-0 border-slate-200/60">
            <HeadphonesIcon className="size-8 text-blue-600 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="font-bold text-slate-900 text-sm">24/7 Support</p>
              <p className="text-xs text-slate-500 mt-0.5">We're here for you</p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-4 pt-6 lg:pt-0 sm:px-4 xl:px-8 border-t lg:border-t-0 border-slate-200/60">
            <ClipboardCheck className="size-8 text-blue-500 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="font-bold text-slate-900 text-sm">Quick Claim</p>
              <p className="text-xs text-slate-500 mt-0.5">Hassle-free process</p>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-4 pt-6 lg:pt-0 sm:px-4 xl:px-8 border-t lg:border-t-0 border-slate-200/60">
            <ShieldCheck className="size-8 text-emerald-500 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="font-bold text-slate-900 text-sm">Secure & Safe</p>
              <p className="text-xs text-slate-500 mt-0.5">Your data is protected</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
