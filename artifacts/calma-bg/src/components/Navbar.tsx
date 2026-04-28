import { Link, useLocation } from "wouter";
import { Search, User, ShieldAlert } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { useAuth } from "@/contexts/AuthContext";

export function Navbar() {
  const [location, setLocation] = useLocation();
  const { user } = useAuth();

  const handleAnchor = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (location !== "/") {
      setLocation("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050d14]/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={`text-sm font-medium transition-colors hover:text-white ${location === '/' ? 'text-white' : 'text-white/60'}`}>
            Home
          </Link>
          <Link href="/classes" className={`text-sm font-medium transition-colors hover:text-white ${location === '/classes' ? 'text-white' : 'text-white/60'}`}>
            Classes
          </Link>
          <a
            href="/#about"
            onClick={handleAnchor("about")}
            data-testid="link-nav-about"
            className="text-sm font-medium text-white/60 hover:text-white cursor-pointer transition-colors"
          >
            About Us
          </a>
          <a
            href="/#contact"
            onClick={handleAnchor("contact")}
            data-testid="link-nav-contact"
            className="text-sm font-medium text-white/60 hover:text-white cursor-pointer transition-colors"
          >
            Contact
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-white/60 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              {user.isAdmin && (
                <Link href="/admin/dashboard">
                  <Button
                    variant="outline"
                    className="hidden sm:inline-flex gap-2 bg-[#00c9b1]/10 border-[#00c9b1]/30 text-[#00c9b1] hover:bg-[#00c9b1]/20 hover:text-[#00c9b1]"
                    data-testid="link-nav-admin"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    Admin
                  </Button>
                </Link>
              )}
              <Link href="/dashboard">
                <Button variant="outline" className="gap-2 bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white">
                  <User className="w-4 h-4" />
                  Dashboard
                </Button>
              </Link>
            </div>
          ) : (
            <Link href="/login">
              <Button className="bg-[#00c9b1] hover:bg-[#00a894] text-black font-semibold rounded-full px-6 glow-effect">
                Book a Session
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
