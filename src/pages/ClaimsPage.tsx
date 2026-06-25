import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, HelpCircle, FileEdit, CloudUpload, ShieldCheck, Wallet, ChevronRight, Clock, Shield, User, Landmark, Headphones, MessageSquare, FilePlus } from "lucide-react";
import { motion } from "motion/react";

export function ClaimsPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const steps = [
    {
      id: 1,
      title: "Claim Registration",
      description: "Register your claim instantly through our website or app.",
      status: "Current",
      icon: FileEdit,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
      statusColor: "text-blue-600 bg-blue-50",
      badgeIcon: Clock,
      badgeText: "Takes 2 mins",
      badgeColor: "text-blue-600",
      lineColor: "bg-blue-500",
    },
    {
      id: 2,
      title: "Document Submission",
      description: "Upload necessary documents securely for quick processing.",
      status: "Pending",
      icon: CloudUpload,
      iconColor: "text-emerald-500",
      iconBg: "bg-emerald-50",
      statusColor: "text-emerald-600 bg-emerald-50",
      badgeIcon: Shield,
      badgeText: "Secure Upload",
      badgeColor: "text-emerald-600",
      lineColor: "bg-slate-200 border-dashed",
    },
    {
      id: 3,
      title: "Verification Process",
      description: "Our dedicated surveyor verifies your documents and claim details.",
      status: "Pending",
      icon: ShieldCheck,
      iconColor: "text-purple-500",
      iconBg: "bg-purple-50",
      statusColor: "text-slate-500 bg-slate-100",
      badgeIcon: User,
      badgeText: "Expert Review",
      badgeColor: "text-purple-600",
      lineColor: "bg-slate-200 border-dashed",
    },
    {
      id: 4,
      title: "Claim Settlement",
      description: "Receive the approved claim amount directly in your bank account.",
      status: "Pending",
      icon: Wallet,
      iconColor: "text-amber-500",
      iconBg: "bg-amber-50",
      statusColor: "text-slate-500 bg-slate-100",
      badgeIcon: Landmark,
      badgeText: "Direct Bank Transfer",
      badgeColor: "text-amber-600",
      lineColor: "bg-transparent",
    },
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-20 md:pt-28 pb-32 font-sans overflow-x-hidden">
      <div className="container mx-auto px-4 max-w-2xl relative">
        
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8 mt-2 md:mt-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)} 
              className="size-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
            >
              <ArrowLeft className="size-5" />
            </button>
            <h1 className="text-base md:text-2xl font-bold text-slate-900 font-heading">Claims Process</h1>
          </div>
          <button className="size-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 hover:bg-slate-50 active:scale-95 transition-all">
            <HelpCircle className="size-5" />
          </button>
        </div>

        {/* Hero Section */}
        <div className="mb-8 relative flex justify-between items-center z-10">
          <div className="max-w-[60%]">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 font-heading leading-tight">
              Simple <span className="text-blue-600">4-Step</span><br />
              Claims Timeline
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Hassle-free process. We're here to help you at every step.
            </p>
          </div>
          {/* Decorative Shield Icon */}
          <div className="relative size-28 md:size-36 flex-shrink-0 mt-4 md:mt-0 mr-2 md:mr-6">
            <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-70"></div>
            <div className="absolute inset-2 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[28px] md:rounded-[36px] shadow-xl shadow-blue-500/30 flex items-center justify-center rotate-3">
              <ShieldCheck className="size-12 md:size-16 text-white drop-shadow-md" strokeWidth={2.5} />
            </div>
            <div className="absolute -left-2 -bottom-2 size-8 bg-emerald-400 rounded-full border-[3px] border-[#f8fafc] flex items-center justify-center shadow-sm">
              <svg className="size-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mb-8 z-10">
          <div className="space-y-6 md:space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const BadgeIcon = step.badgeIcon;
              
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  key={step.id} 
                  className="flex gap-4 md:gap-6 relative"
                >
                  {/* Timeline Line & Node */}
                  <div className="flex flex-col items-center pt-2 relative z-10">
                    <div className={`size-8 rounded-full flex items-center justify-center text-sm font-bold shadow-sm z-10 ${step.status === 'Current' ? 'bg-blue-600 text-white' : 'bg-slate-400 text-white'}`}>
                      {step.id}
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`w-0.5 flex-1 mt-2 mb-[-1.5rem] rounded-full ${step.status === 'Current' ? 'bg-blue-600' : 'bg-slate-200 border-l-2 border-dashed border-slate-300'}`}></div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className={`flex-1 bg-white rounded-3xl p-5 md:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border ${step.status === 'Current' ? 'border-blue-100 ring-1 ring-blue-50' : 'border-slate-100'} relative cursor-pointer active:scale-[0.99] transition-transform`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className={`size-12 rounded-2xl ${step.iconBg} flex items-center justify-center shrink-0`}>
                        <Icon className={`size-6 ${step.iconColor}`} strokeWidth={2} />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider ${step.statusColor}`}>
                        {step.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center gap-4">
                      <div className="flex-1">
                        <h3 className="text-base md:text-lg font-bold text-slate-900 mb-1">{step.title}</h3>
                        <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-3">
                          {step.description}
                        </p>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-100 bg-slate-50">
                          <BadgeIcon className={`size-3.5 ${step.badgeColor}`} />
                          <span className={`text-xs font-medium ${step.badgeColor}`}>{step.badgeText}</span>
                        </div>
                      </div>
                      <ChevronRight className="size-5 text-slate-300 shrink-0" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Support Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="bg-white rounded-3xl p-4 md:p-5 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 mb-20 md:mb-6"
        >
          <div className="flex items-center gap-3 md:gap-4">
            <div className="size-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0 relative">
              <Headphones className="size-6 text-blue-600" />
              <div className="absolute top-0 right-0 size-3 bg-red-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Need help?</h4>
              <p className="text-slate-500 text-xs md:text-sm">Our support team is always<br className="md:hidden" /> available for you.</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-700 font-bold rounded-2xl text-xs md:text-sm hover:bg-blue-100 transition-colors shrink-0">
            Contact Support
            <MessageSquare className="size-4" />
          </button>
        </motion.div>

        {/* Floating Action Button */}
        <div className="fixed bottom-20 md:bottom-8 left-0 right-0 px-4 flex justify-center z-40">
          <button className="w-full max-w-2xl h-14 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl font-bold text-base shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <FilePlus className="size-5" />
            Start a New Claim
          </button>
        </div>

      </div>
    </div>
  );
}
