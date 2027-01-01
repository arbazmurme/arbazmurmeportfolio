"use client";
import { usePathname } from "next/navigation";
import { useTheme } from "../context/ThemeContext";
import {
  HomeIcon,
  BriefcaseIcon,
  CodeBracketSquareIcon,
  BookOpenIcon,
  UserIcon,
  EnvelopeIcon,
} from "@heroicons/react/20/solid";
import TransitionLink from "../components/TransitionLink";

const BottomNavigation = () => {
  const { theme } = useTheme();
  const pathname = usePathname();

  const iconStyles = {
    light: {
      icon: "text-gray-700 group-hover:text-[#ffb400]",
      background: "bg-white/90 border-t border-gray-200/80 backdrop-blur-lg shadow-[0_-4px_20px_rgba(0,0,0,0.08)]",
      active: "text-[#ff8c00]",
    },
    dark: {
      icon: "text-gray-400 group-hover:text-[#ffb400]",
      background: "bg-[#060814]/90 border-t border-white/10 backdrop-blur-lg shadow-[0_-4px_20px_rgba(0,0,0,0.5)]",
      active: "text-[#ffb400]",
    },
  };

  const styles = iconStyles[theme] || iconStyles.dark;

  const navigationItems = [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/about", icon: UserIcon, label: "About" },
    { href: "/work", icon: CodeBracketSquareIcon, label: "Work" },
    { href: "/portfolio", icon: BriefcaseIcon, label: "Journey" },
    { href: "/contact", icon: EnvelopeIcon, label: "Contact" },
    { href: "/blog", icon: BookOpenIcon, label: "Blog" },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className={`fixed bottom-0 left-0 z-50 w-full h-16 pb-[env(safe-area-inset-bottom)] ${styles.background}`}
    >
      <div className="grid h-full max-w-xl grid-cols-6 mx-auto items-center font-medium">
        {navigationItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname?.startsWith(item.href);

          return (
            <TransitionLink
              href={item.href}
              label={item.label}
              key={item.href}
              className="inline-flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 min-h-[44px] group cursor-pointer"
            >
              <item.icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? styles.active : styles.icon
                }`}
              />
              <span
                className={`text-[10px] leading-none tracking-tight transition-colors ${
                  isActive ? `${styles.active} font-bold` : styles.icon
                }`}
              >
                {item.label}
              </span>
            </TransitionLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
