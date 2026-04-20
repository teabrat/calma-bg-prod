import { Logo } from "./Logo";
import { Link } from "wouter";
import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050d14] border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Logo className="mb-6" />
            <p className="text-white/60 max-w-sm mb-6 leading-relaxed">
              A transformative personal sanctuary. Find your inner calm and transform your mind and body with our premium yoga and pilates sessions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#00c9b1] hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#00c9b1] hover:text-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#00c9b1] hover:text-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-white/60 hover:text-[#00c9b1] transition-colors">Home</Link></li>
              <li><Link href="/classes" className="text-white/60 hover:text-[#00c9b1] transition-colors">Classes</Link></li>
              <li><a href="#" className="text-white/60 hover:text-[#00c9b1] transition-colors">About Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#00c9b1] transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="text-white/60">123 Wellness Ave, Sofia, Bulgaria</li>
              <li className="text-white/60">+359 88 123 4567</li>
              <li className="text-white/60">hello@calmabg.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} CALMA BG. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
