import { Link } from "wouter";
import { motion } from "framer-motion";
import { PhoneCall, PlayCircle, Star, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StarryBackground } from "@/components/StarryBackground";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImg from "@assets/ChatGPT_Image_Mar_27,_2026,_04_44_52_PM_1776700858346.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />

      <main className="flex-grow z-10">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="max-w-2xl"
              >
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                  <Star className="w-4 h-4 text-[#00c9b1]" />
                  <span className="text-sm font-medium tracking-wide text-white/80">PREMIUM WELLNESS STUDIO</span>
                </motion.div>
                
                <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
                  Find Your <span className="text-[#00c9b1]">Inner Calm</span>
                  <br /> Transform Your <br />
                  <span className="text-gradient">Mind & Body</span>
                </motion.h1>
                
                <motion.p variants={fadeInUp} className="text-lg text-white/60 mb-10 leading-relaxed max-w-xl">
                  Step into a transformative personal sanctuary. Our premium yoga and pilates sessions are designed to help you achieve perfect harmony and well-being.
                </motion.p>
                
                <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-6 mb-12">
                  <Link href="/classes">
                    <Button size="lg" className="bg-[#00c9b1] hover:bg-[#00a894] text-black font-bold rounded-full px-8 h-14 text-base glow-effect">
                      Book a Session
                    </Button>
                  </Link>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <PhoneCall className="w-5 h-5 text-[#00c9b1]" />
                    </div>
                    <div>
                      <div className="text-sm text-white/60">Call us now</div>
                      <div className="font-semibold">+359 88 123 4567</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 gap-6">
                  <div className="glass-card rounded-2xl p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#00c9b1]/20 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5 text-[#00c9b1]" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Relax & Rejuvenate</h4>
                      <p className="text-sm text-white/50">Personalized yoga and pilates sessions</p>
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#FF9D00]/20 flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-[#FF9D00]" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Mind & Body Balance</h4>
                      <p className="text-sm text-white/50">Achieve harmony and well-being</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative lg:h-[700px] flex items-center justify-center"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00c9b1]/20 via-transparent to-[#FF9D00]/10 rounded-full blur-3xl opacity-50"></div>
                <div className="relative w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,201,177,0.2)]">
                  <img src={heroImg} alt="Yoga meditation" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050d14] via-transparent to-transparent"></div>
                  
                  <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-all group border border-white/30">
                    <PlayCircle className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Classes Section */}
        <section className="py-24 bg-[#03080c] relative z-10 border-t border-white/5">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our <span className="text-[#00c9b1]">Classes</span></h2>
              <p className="text-white/60 text-lg">
                Discover the perfect session for your journey. Whether you're a beginner or an advanced practitioner, we have something for everyone.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Yoga Classes", price: "5200", color: "#00c9b1", desc: "Find peace and flexibility with our traditional yoga sessions." },
                { title: "Pilates Sessions", price: "750", color: "#FF9D00", desc: "Strengthen your core and improve posture." },
                { title: "Private Training", price: "1330", color: "#00FF88", desc: "1-on-1 sessions tailored specifically to your goals." }
              ].map((cls, i) => (
                <Card key={i} className="glass-card bg-[#050d14]/80 border-white/10 overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                  <div className="h-2" style={{ backgroundColor: cls.color }}></div>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-2 text-white">{cls.title}</h3>
                    <p className="text-white/50 mb-6 min-h-[48px]">{cls.desc}</p>
                    <div className="text-3xl font-bold mb-8 text-white">
                      ₣ {cls.price} <span className="text-sm text-white/40 font-normal">/ session</span>
                    </div>
                    <Link href="/classes">
                      <Button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full group-hover:bg-[#00c9b1] group-hover:text-black group-hover:border-transparent transition-all">
                        Join Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
