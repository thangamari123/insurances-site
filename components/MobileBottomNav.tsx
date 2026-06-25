import { Link, useLocation } from "react-router-dom";
import { ShieldCheck, FileText, MessageCircle, User } from "lucide-react";

const FilledHomeIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
    <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
    <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
  </svg>
);

export function MobileBottomNav() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: FilledHomeIcon, iconColor: "text-blue-600" },
    { name: "Plans", path: "/plans", icon: ShieldCheck, iconColor: "text-blue-500" },
    { name: "Claims", path: "/claims", icon: FileText, iconColor: "text-teal-400" },
    { name: "Support", path: "/support", icon: MessageCircle, iconColor: "text-indigo-500" },
    { name: "About Me", path: "/about", icon: User, iconColor: "text-orange-500" },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-[60] pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-around h-[80px] px-2 pb-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          // Check if active based on pathname or hash
          let isActive = false;
          if (item.path === "/") {
            isActive = location.pathname === "/" && !location.hash;
          } else if (item.path.startsWith("/#")) {
            isActive = location.pathname === "/" && location.hash === item.path.replace("/", "");
          } else {
            isActive = location.pathname.startsWith(item.path);
          }
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center w-[72px] h-[64px] rounded-[20px] transition-all duration-300 ${
                isActive ? "bg-[#f0f5ff]" : "bg-transparent"
              }`}
            >
              <div className={`mb-1 relative flex items-center justify-center ${item.iconColor}`}>
                <Icon 
                  className="size-[26px]" 
                  fill="currentColor" 
                  stroke="white" 
                  strokeWidth={1.5} 
                />
              </div>
              <span className={`text-[12px] ${
                isActive ? "text-blue-600 font-bold" : "text-slate-600 font-semibold"
              }`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default MobileBottomNav;
