import { Users, HeadphonesIcon, ClipboardCheck, ShieldCheck, ArrowRight, FileText, ChevronRight } from "lucide-react";

export function ClaimAndTrustFeatures() {
  return (
    <section className="pb-8 md:pb-8 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Claim in 4 Steps Banner */}
        <div className="bg-[#f2f7ff] rounded-2xl p-5 md:p-8 flex flex-row items-center justify-between gap-4 md:gap-8 mb-6 md:mb-16 relative overflow-hidden">
          
          <div className="flex-shrink-0 text-left z-10">
            <h3 className="text-[15px] md:text-xl font-heading font-extrabold text-slate-900 mb-1 leading-tight">Claim in 4 Simple Steps</h3>
            <p className="text-[11px] md:text-sm text-slate-600 mb-4 md:mb-0">Quick, Transparent & Hassle-free</p>
            
            {/* Mobile Link */}
            <a href="#claims" className="inline-flex md:hidden items-center text-blue-600 font-bold text-[11px] hover:text-blue-700 transition-colors gap-1">
              Learn More <ArrowRight className="size-3" />
            </a>
          </div>

          {/* Desktop Steps */}
          <div className="hidden md:flex flex-row items-center gap-6 flex-grow justify-center z-10">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-white text-slate-800 font-bold flex items-center justify-center shadow-sm text-sm shrink-0">1</div>
              <span className="text-sm font-medium text-slate-700 leading-tight">Register<br/>Your Claim</span>
            </div>
            <ArrowRight className="size-4 text-slate-400 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-white text-slate-800 font-bold flex items-center justify-center shadow-sm text-sm shrink-0">2</div>
              <span className="text-sm font-medium text-slate-700 leading-tight">Submit<br/>Documents</span>
            </div>
            <ArrowRight className="size-4 text-slate-400 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-white text-slate-800 font-bold flex items-center justify-center shadow-sm text-sm shrink-0">3</div>
              <span className="text-sm font-medium text-slate-700 leading-tight">Verification<br/>Process</span>
            </div>
            <ArrowRight className="size-4 text-slate-400 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-white text-slate-800 font-bold flex items-center justify-center shadow-sm text-sm shrink-0">4</div>
              <span className="text-sm font-medium text-slate-700 leading-tight">Claim<br/>Settlement</span>
            </div>
          </div>

          {/* Desktop Button */}
          <div className="hidden md:block flex-shrink-0 z-10">
            <a href="#claims" className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors shadow-sm">
              Learn More
            </a>
          </div>

          {/* Mobile Right Icon Component */}
          <div className="md:hidden relative z-10 flex-shrink-0 flex items-center justify-center pr-2">
             <div className="relative">
                <FileText className="size-16 text-blue-100 opacity-60" strokeWidth={1} />
                <div className="absolute -bottom-2 -right-2 size-8 bg-blue-500 rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center border-2 border-white">
                  <ShieldCheck className="size-4 text-white" strokeWidth={3} />
                </div>
             </div>
          </div>
          
        </div>

        {/* Mobile Need Help Banner */}
        <div className="md:hidden bg-[#f9fafb] rounded-2xl p-4 flex items-center justify-between gap-4 border border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="size-10 bg-blue-50/50 rounded-full flex items-center justify-center shrink-0">
              <HeadphonesIcon className="size-5 text-blue-600" strokeWidth={2} />
            </div>
            <div>
              <h4 className="text-[13px] font-extrabold text-slate-900 leading-tight mb-0.5">Need Help?</h4>
              <p className="text-[10px] text-slate-500 font-medium">Our support team is here for you 24/7</p>
            </div>
          </div>
          <ChevronRight className="size-4 text-slate-400 shrink-0" />
        </div>

      </div>
    </section>
  );
}

export default ClaimAndTrustFeatures;
