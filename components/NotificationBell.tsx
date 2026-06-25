import { useState, useEffect } from "react";
import { Bell, ShieldCheck, HeartPulse, Plane } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

const PLANS_DATA = [
  { id: 1, title: "Life Insurance", desc: "Secure your family's financial future today.", icon: ShieldCheck, color: "text-blue-500", bg: "bg-blue-50" },
  { id: 2, title: "Health Insurance", desc: "Comprehensive health coverage for peace of mind.", icon: HeartPulse, color: "text-emerald-500", bg: "bg-emerald-50" },
  { id: 3, title: "Travel Insurance", desc: "Explore the world worry-free with our travel plans.", icon: Plane, color: "text-amber-500", bg: "bg-amber-50" }
];

const playNotificationSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // A soft, pleasant "pop/ding" sound
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08);
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {
    // Ignore errors (like browser autoplay policies before user interaction)
  }
};

export function NotificationBell() {
  const [notifications, setNotifications] = useState<typeof PLANS_DATA>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  useEffect(() => {
    // Automate dropping notifications one by one
    const timers = PLANS_DATA.map((plan, index) => {
      return setTimeout(() => {
        setNotifications(prev => [plan, ...prev]);
        setHasUnread(true);
        playNotificationSound();
      }, (index + 1) * 3000); // Drop one every 3 seconds
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasUnread(false);
    }
  };

  return (
    <div className="relative md:hidden">
      <button 
        onClick={toggleDropdown}
        className="p-2 -mr-2 text-slate-900 relative transition-transform hover:scale-105 active:scale-95"
        aria-label="Notifications"
      >
        <Bell className="size-6" />
        <AnimatePresence>
          {hasUnread && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute top-1.5 right-1.5 flex size-2.5"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full size-2.5 bg-red-500 border-2 border-white"></span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for closing when clicking outside on mobile */}
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 top-full mt-2 w-[85vw] max-w-[320px] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 origin-top-right"
            >
              <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 backdrop-blur-sm">
                <span className="font-bold text-slate-900 text-[15px]">Notifications</span>
                {notifications.length > 0 && (
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {notifications.length} New
                  </span>
                )}
              </div>
              <div className="max-h-[60vh] overflow-y-auto overscroll-contain">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center flex flex-col items-center justify-center gap-2">
                    <Bell className="size-8 text-slate-200" />
                    <span className="text-slate-500 text-sm font-medium">No notifications yet</span>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    <AnimatePresence>
                      {notifications.map((notif) => {
                        const Icon = notif.icon;
                        return (
                          <motion.div
                            key={notif.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-4 hover:bg-slate-50 transition-colors flex gap-3.5 relative overflow-hidden group"
                          >
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className={`size-10 rounded-full ${notif.bg} flex items-center justify-center shrink-0`}>
                              <Icon className={`size-5 ${notif.color}`} />
                            </div>
                            <div className="flex flex-col flex-1">
                              <span className="text-[13px] font-bold text-slate-900 mb-0.5">{notif.title}</span>
                              <span className="text-xs text-slate-500 leading-[1.4] mb-2">{notif.desc}</span>
                              <Link 
                                to="/plans" 
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center text-[10px] font-bold text-blue-600 uppercase tracking-wide hover:text-blue-700 gap-1"
                              >
                                View Plan &rarr;
                              </Link>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </div>
              <Link 
                to="/plans" 
                onClick={() => setIsOpen(false)}
                className="block w-full text-center py-3 bg-slate-50 hover:bg-slate-100 border-t border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-600 hover:text-blue-600 transition-colors"
              >
                View All Plans
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
