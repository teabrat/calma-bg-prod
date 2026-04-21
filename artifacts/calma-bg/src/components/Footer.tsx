import { Logo } from "./Logo";
import { Link, useLocation } from "wouter";
import { Instagram, Facebook, Twitter, MapPin, Mail, PhoneCall } from "lucide-react";

export function Footer() {
  const [location, setLocation] = useLocation();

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
    <footer className="relative z-10 bg-gradient-to-b from-[#050d14] to-[#02070a] border-t border-white/10 pt-20 pb-8 mt-auto">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00c9b1]/40 to-transparent" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          <div className="md:col-span-5">
            <Logo className="mb-6" />
            <p className="text-white/60 max-w-sm mb-8 leading-relaxed">
              A transformative personal sanctuary in the heart of Sofia. Find your
              inner calm and transform your mind and body with our premium yoga
              and pilates sessions.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-[#00c9b1] hover:text-black hover:border-transparent transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-semibold mb-6">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-white/60 hover:text-[#00c9b1] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/classes" className="text-white/60 hover:text-[#00c9b1] transition-colors">
                  Classes
                </Link>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={handleAnchor("about")}
                  className="text-white/60 hover:text-[#00c9b1] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={handleAnchor("contact")}
                  className="text-white/60 hover:text-[#00c9b1] transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <Link href="/login" className="text-white/60 hover:text-[#00c9b1] transition-colors">
                  Member Login
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-semibold mb-6">Visit Our Sanctuary</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="w-4 h-4 mt-1 text-[#00c9b1] shrink-0" />
                <span>123 Wellness Avenue, Sofia 1000, Bulgaria</span>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <PhoneCall className="w-4 h-4 mt-1 text-[#FF9D00] shrink-0" />
                <span>+359 88 123 4567</span>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <Mail className="w-4 h-4 mt-1 text-[#00FF88] shrink-0" />
                <span>hello@calmabg.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} CALMA BG. All rights reserved.</p>
          <p className="text-white/30">Crafted with intention in Sofia, Bulgaria</p>
        </div>
      </div>
    </footer>
  );
}
