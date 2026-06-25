import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle, Mail, Phone, HelpCircle, Send, ChevronRight, Headphones, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export function SupportPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const supportOptions = [
    {
      id: "whatsapp",
      icon: MessageCircle,
      title: "WhatsApp Chat",
      description: "Chat with us instantly",
      iconColor: "text-green-600",
      iconBg: "bg-green-100",
      action: () => window.open('https://wa.me/18001234567', '_blank'),
    },
    {
      id: "email",
      icon: Mail,
      title: "Email Us",
      description: "support@trusted.com",
      iconColor: "text-slate-600",
      iconBg: "bg-slate-100",
      action: () => window.location.href = 'mailto:support@trusted.com',
    },
    {
      id: "call",
      icon: Phone,
      title: "Call Us",
      description: "1800-123-4567",
      iconColor: "text-teal-700",
      iconBg: "bg-teal-50",
      action: () => window.location.href = 'tel:18001234567',
    },
    {
      id: "faq",
      icon: HelpCircle,
      title: "FAQs",
      description: "Find answers to common questions",
      iconColor: "text-orange-600",
      iconBg: "bg-orange-100",
      action: () => navigate('/#faq'),
    },
    {
      id: "concern",
      icon: Send,
      title: "Raise a Concern",
      description: "We will get back to you",
      iconColor: "text-purple-600",
      iconBg: "bg-purple-100",
      action: () => window.location.href = 'mailto:escalations@trusted.com',
    },
  ];

  return (
    <div className="bg-white min-h-screen pt-20 md:pt-28 pb-24 md:pb-32">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header Section */}
        <div className="flex items-center gap-4 mt-4 md:mt-0 mb-6 md:mb-8">
          <button 
            onClick={() => navigate(-1)} 
            className="size-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div>
            <h1 className="text-base md:text-3xl font-bold text-slate-900 font-heading">Support</h1>
            <p className="text-slate-500 text-xs md:text-base mt-0.5 md:mt-1">We're here to help you</p>
          </div>
        </div>

        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-blue-50/80 rounded-3xl p-5 md:p-8 mb-8 md:mb-10 relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute -right-8 -top-8 size-40 md:size-64 bg-blue-200/50 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex justify-between items-start relative z-10">
            <div className="max-w-[60%]">
              <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3 font-heading">Need Help?</h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                Our support team is available 24x7 to assist you.
              </p>
            </div>
            
            {/* Headphones Icon Container */}
            <div className="size-20 md:size-28 shrink-0 relative mt-2 md:mt-0 mr-2 md:mr-4">
              <Headphones className="size-full text-blue-600 drop-shadow-lg" strokeWidth={1.5} />
            </div>
          </div>

          <a href="tel:18001234567" className="w-full h-12 md:h-14 bg-white rounded-2xl flex items-center justify-center gap-2 font-bold text-blue-700 shadow-sm border border-blue-100 active:scale-[0.98] transition-all group relative z-10">
            <Phone className="size-4 md:size-5" />
            Call Us Now
          </a>
        </motion.div>

        {/* List Section */}
        <div className="mb-4">
          <h2 className="text-lg md:text-2xl font-bold text-slate-900 mb-4 md:mb-6 font-heading">How can we help?</h2>
          
          <div className="space-y-3 md:space-y-4">
            {supportOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
                  key={option.id}
                  className="bg-white rounded-2xl p-4 md:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors group"
                  onClick={option.action}
                >
                  <div className="flex items-center gap-4">
                    <div className={`size-12 md:size-14 rounded-2xl ${option.iconBg} flex items-center justify-center shrink-0`}>
                      <Icon className={`size-5 md:size-6 ${option.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm md:text-base mb-0.5">{option.title}</h3>
                      <p className="text-slate-500 text-xs md:text-sm">{option.description}</p>
                    </div>
                  </div>
                  <div className="text-slate-400 group-hover:text-slate-600 transition-colors">
                    <ChevronRight className="size-5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
