import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function ClaimSupportBannerMobile() {
  return (
    <div className="px-4 mb-10 md:mb-16 -mt-2 md:mt-8 container mx-auto max-w-5xl">
      <div className="bg-gradient-to-br from-[#eefaf2] to-[#dcf4e4] rounded-[20px] md:rounded-[32px] p-5 md:p-10 relative overflow-hidden flex items-center justify-between shadow-sm border border-[#cdebd7]">
        
        {/* Text Content */}
        <div className="relative z-10 w-[60%] md:w-[70%]">
          <h4 className="text-[17px] md:text-3xl font-bold text-[#0f172a] leading-tight mb-1.5 md:mb-3">Need Help With Claims?</h4>
          <p className="text-[13px] md:text-lg text-slate-700 leading-snug mb-4 md:mb-8 font-medium">
            We stand with you until your claim is settled.
          </p>
          <Link 
            to="/support" 
            className="inline-flex items-center justify-center bg-[#22a048] text-white text-[13px] md:text-base font-bold py-2 px-5 md:py-3.5 md:px-8 rounded-lg md:rounded-xl hover:bg-[#1c8a3c] transition-colors shadow-sm"
          >
            Get Support
          </Link>
        </div>
        
        {/* CSS Art Graphic mimicking the image */}
        <div className="absolute right-0 md:right-10 bottom-[-15px] md:bottom-[-20px] scale-[1] md:scale-[1.6] origin-bottom-right opacity-100 pointer-events-none">
           <div className="relative w-32 h-36 flex items-end justify-end">
              
              {/* Clipboard Base */}
              <div className="absolute right-2 top-4 bg-white rounded-lg shadow-md w-[80px] h-[100px] border border-slate-100 flex flex-col items-center rotate-[4deg]">
                 {/* Clipboard Clip */}
                 <div className="absolute -top-3 w-10 h-4 bg-slate-700 rounded-t-md rounded-b-sm border-b-2 border-slate-800 flex items-center justify-center shadow-sm z-10">
                    <div className="size-1.5 bg-slate-500 rounded-full"></div>
                 </div>
                 
                 {/* Clipboard Content */}
                 <div className="mt-4 text-[10px] font-extrabold text-[#1f8f41] text-center leading-tight tracking-tight">
                   CLAIM<br/>SUPPORT
                 </div>
                 
                 {/* Fake Text Lines */}
                 <div className="w-12 h-[3px] bg-slate-200 rounded-full mt-3"></div>
                 <div className="w-14 h-[3px] bg-slate-200 rounded-full mt-1.5"></div>
                 <div className="w-10 h-[3px] bg-slate-200 rounded-full mt-1.5"></div>
                 <div className="w-12 h-[3px] bg-slate-200 rounded-full mt-1.5"></div>
              </div>

              {/* Shield Icon overlapping */}
              <div className="absolute bottom-6 right-12 bg-white rounded-full p-[2px] shadow-lg z-20">
                 <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <ShieldCheck className="size-10 text-white" fill="#2563eb" stroke="white" strokeWidth={1.5} />
                 </div>
              </div>

           </div>
        </div>
        
      </div>
    </div>
  );
}

export default ClaimSupportBannerMobile;
