"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  LogOut,
  Home,
  QrCode,
  University,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUniversityAuth, setIsUniversityAuth] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("university_auth");
    setIsUniversityAuth(!!auth);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("university_auth");
    setIsUniversityAuth(false);
    router.push("/");
  };

  // Navigation pour l'interface publique
  const publicNavItems = [
    { name: "Accueil", href: "/", icon: Home },
    { name: "Vérification", href: "/verification", icon: QrCode },
    { name: "Universités", href: "/universite/login", icon: University },
  ];

  // Navigation pour l'espace université
  const universityNavItems = [
    { name: "Tableau de Bord", href: "/universite/dashboard" },
    { name: "Ajouter", href: "/universite/ajouter" },
    { name: "Soumission Masse", href: "/universite/soumission-masse" },
    { name: "Validation", href: "/universite/validation" },
    { name: "Historique", href: "/universite/historique" },
  ];

  const isUniversitySpace =
    pathname.startsWith("/universite") && pathname !== "/universite/login";
  const navItems = isUniversitySpace ? universityNavItems : publicNavItems;

  return (
    <nav className="sticky top-0 z-50 glass-dark backdrop-blur-xl border-b border-white/10 shadow-2xl">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center group">
              <div className="relative">
                <Sparkles className="h-8 w-8 text-tech-purple mr-3 animate-pulse" />
                <div className="absolute inset-0 h-8 w-8 bg-tech-purple/20 rounded-full blur-xl animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold gradient-text tracking-tight">
                DiplomaChain
              </span>
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`group relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  pathname === item.href
                    ? "bg-gradient-to-r from-tech-purple to-blue-600 text-white shadow-lg shadow-tech-purple/25"
                    : "text-white/80 hover:text-white hover:bg-white/10 hover:backdrop-blur-sm"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {"icon" in item && (
                  <item.icon
                    className={`h-4 w-4 transition-transform duration-300 ${
                      pathname === item.href
                        ? "scale-110"
                        : "group-hover:scale-110"
                    }`}
                  />
                )}
                {item.name}
                {pathname === item.href && (
                  <div className="absolute inset-0 bg-gradient-to-r from-tech-purple to-blue-600 rounded-xl blur-lg opacity-50 -z-10"></div>
                )}
              </Link>
            ))}

            {isUniversityAuth && isUniversitySpace && (
              <Button
                onClick={handleLogout}
                className="ml-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 btn-modern"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 focus:outline-none transition-all duration-300 hover:scale-110"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden animate-fadeIn">
          <div className="px-6 pt-2 pb-6 space-y-2 glass border-t border-white/10">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-4 py-3 rounded-xl text-base font-medium flex items-center gap-3 transition-all duration-300 ${
                  pathname === item.href
                    ? "bg-gradient-to-r from-tech-purple to-blue-600 text-white shadow-lg"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {"icon" in item && <item.icon className="h-5 w-5" />}
                {item.name}
              </Link>
            ))}

            {isUniversityAuth && isUniversitySpace && (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-white/80 hover:text-white hover:bg-red-500/20 flex items-center gap-3 transition-all duration-300"
              >
                <LogOut className="h-5 w-5" />
                Déconnexion
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
