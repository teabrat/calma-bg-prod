import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  PhoneCall,
  PlayCircle,
  Star,
  Sparkles,
  Heart,
  Leaf,
  Wind,
  Award,
  MapPin,
  Mail,
  Clock,
  Send,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StarryBackground } from "@/components/StarryBackground";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import heroImg from "@assets/ChatGPT_Image_Mar_27,_2026,_04_44_52_PM_1776700858346.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Home() {
  const { toast } = useToast();
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast({
        title: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Message sent",
      description: "We will get back to you shortly. Namaste.",
    });
    setContactForm({ name: "", email: "", message: "" });
  };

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
                <motion.div
                  variants={fadeInUp}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6"
                >
                  <Star className="w-4 h-4 text-[#00c9b1]" />
                  <span className="text-sm font-medium tracking-wide text-white/80">
                    PREMIUM WELLNESS STUDIO
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeInUp}
                  className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6"
                >
                  Find Your <span className="text-[#00c9b1]">Inner Calm</span>
                  <br /> Transform Your <br />
                  <span className="text-gradient">Mind & Body</span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="text-lg text-white/60 mb-10 leading-relaxed max-w-xl"
                >
                  Step into a transformative personal sanctuary. Our premium yoga
                  and pilates sessions are designed to help you achieve perfect
                  harmony and well-being.
                </motion.p>

                <motion.div
                  variants={fadeInUp}
                  className="flex flex-wrap items-center gap-6 mb-12"
                >
                  <Link href="/classes">
                    <Button
                      size="lg"
                      data-testid="button-hero-book"
                      className="bg-[#00c9b1] hover:bg-[#00a894] text-black font-bold rounded-full px-8 h-14 text-base glow-effect"
                    >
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
                      <p className="text-sm text-white/50">
                        Personalized yoga and pilates sessions
                      </p>
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#FF9D00]/20 flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-[#FF9D00]" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Mind & Body Balance</h4>
                      <p className="text-sm text-white/50">
                        Achieve harmony and well-being
                      </p>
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
                  <img
                    src={heroImg}
                    alt="Yoga meditation"
                    className="w-full h-full object-cover"
                  />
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
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Our <span className="text-[#00c9b1]">Classes</span>
              </h2>
              <p className="text-white/60 text-lg">
                Discover the perfect session for your journey. Whether you're a
                beginner or an advanced practitioner, we have something for
                everyone.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Yoga Classes",
                  priceEur: 25,
                  priceUsd: 27,
                  color: "#00c9b1",
                  desc: "Find peace and flexibility with our traditional yoga sessions.",
                },
                {
                  title: "Pilates Sessions",
                  priceEur: 30,
                  priceUsd: 32,
                  color: "#FF9D00",
                  desc: "Strengthen your core and improve posture.",
                },
                {
                  title: "Private Training",
                  priceEur: 65,
                  priceUsd: 70,
                  color: "#00FF88",
                  desc: "1-on-1 sessions tailored specifically to your goals.",
                },
              ].map((cls, i) => (
                <Card
                  key={i}
                  className="glass-card bg-[#050d14]/80 border-white/10 overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div
                    className="h-2"
                    style={{ backgroundColor: cls.color }}
                  ></div>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-2 text-white">
                      {cls.title}
                    </h3>
                    <p className="text-white/50 mb-6 min-h-[48px]">{cls.desc}</p>
                    <div className="mb-8">
                      <div className="text-3xl font-bold text-white">
                        €{cls.priceEur}
                        <span className="text-sm text-white/40 font-normal">
                          {" "}/ session
                        </span>
                      </div>
                      <div className="text-sm text-white/40 mt-1">
                        ≈ ${cls.priceUsd} USD
                      </div>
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

        {/* About Us Section */}
        <section
          id="about"
          className="py-24 relative z-10 border-t border-white/5 scroll-mt-24"
        >
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00c9b1]/20 via-transparent to-[#FF9D00]/15 rounded-[2rem] blur-3xl opacity-60"></div>
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[3/4] shadow-[0_0_30px_rgba(0,201,177,0.15)]">
                      <img
                        src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80"
                        alt="Yoga practice"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-white/10 aspect-square">
                      <img
                        src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80"
                        alt="Studio space"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="rounded-2xl overflow-hidden border border-white/10 aspect-square">
                      <img
                        src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80"
                        alt="Pilates class"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[3/4]">
                      <img
                        src="https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=600&q=80"
                        alt="Meditation"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                  <Heart className="w-4 h-4 text-[#FF9D00]" />
                  <span className="text-sm font-medium tracking-wide text-white/80">
                    OUR STORY
                  </span>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  A Sanctuary for Your{" "}
                  <span className="text-[#00c9b1]">Mind</span>,{" "}
                  <span className="text-[#FF9D00]">Body</span>, and{" "}
                  <span className="text-[#00FF88]">Spirit</span>
                </h2>

                <p className="text-white/60 text-lg leading-relaxed mb-6">
                  Born in the heart of Sofia, CALMA BG was founded on a single
                  belief: that everyone deserves a space to slow down, reconnect,
                  and rediscover themselves. For over a decade, our certified
                  instructors have guided thousands through transformative yoga
                  and pilates journeys.
                </p>
                <p className="text-white/50 leading-relaxed mb-10">
                  We blend ancient wisdom with modern movement science, creating
                  experiences that nourish both body and soul. Whether you seek
                  strength, flexibility, or simply a moment of stillness, our
                  doors are open.
                </p>

                <div className="grid sm:grid-cols-2 gap-5 mb-10">
                  {[
                    {
                      icon: Leaf,
                      title: "Mindful Practice",
                      desc: "Rooted in tradition, guided by intention.",
                      color: "#00c9b1",
                    },
                    {
                      icon: Award,
                      title: "Certified Masters",
                      desc: "Internationally trained instructors.",
                      color: "#FF9D00",
                    },
                    {
                      icon: Wind,
                      title: "Holistic Approach",
                      desc: "Breathwork, movement, and meditation.",
                      color: "#00FF88",
                    },
                    {
                      icon: Heart,
                      title: "Personal Care",
                      desc: "Every member, every journey, honored.",
                      color: "#00c9b1",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="glass-card rounded-2xl p-5 flex items-start gap-4"
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${item.color}33` }}
                      >
                        <item.icon
                          className="w-5 h-5"
                          style={{ color: item.color }}
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm text-white/50">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-8 pt-8 border-t border-white/10">
                  <div>
                    <div className="text-3xl font-bold text-[#00c9b1]">10+</div>
                    <div className="text-sm text-white/50">Years of Practice</div>
                  </div>
                  <div className="w-px h-12 bg-white/10"></div>
                  <div>
                    <div className="text-3xl font-bold text-[#FF9D00]">2.5k+</div>
                    <div className="text-sm text-white/50">Happy Members</div>
                  </div>
                  <div className="w-px h-12 bg-white/10"></div>
                  <div>
                    <div className="text-3xl font-bold text-[#00FF88]">15</div>
                    <div className="text-sm text-white/50">Expert Teachers</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-24 bg-[#03080c] relative z-10 border-t border-white/5 scroll-mt-24"
        >
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                <Send className="w-4 h-4 text-[#00c9b1]" />
                <span className="text-sm font-medium tracking-wide text-white/80">
                  GET IN TOUCH
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Begin Your <span className="text-[#00c9b1]">Journey</span> With Us
              </h2>
              <p className="text-white/60 text-lg">
                Whether you have a question, want to book a session, or simply
                want to say hello — we'd love to hear from you.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2 space-y-5"
              >
                {[
                  {
                    icon: MapPin,
                    title: "Visit Us",
                    lines: ["123 Wellness Avenue", "Sofia 1000, Bulgaria"],
                    color: "#00c9b1",
                  },
                  {
                    icon: PhoneCall,
                    title: "Call Us",
                    lines: ["+359 88 123 4567", "Mon - Sun, 7:00 - 22:00"],
                    color: "#FF9D00",
                  },
                  {
                    icon: Mail,
                    title: "Email Us",
                    lines: ["hello@calmabg.com", "support@calmabg.com"],
                    color: "#00FF88",
                  },
                  {
                    icon: Clock,
                    title: "Studio Hours",
                    lines: ["Weekdays: 6:00 - 22:00", "Weekends: 8:00 - 20:00"],
                    color: "#00c9b1",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:-translate-y-1 transition-transform"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${item.color}26` }}
                    >
                      <item.icon
                        className="w-5 h-5"
                        style={{ color: item.color }}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{item.title}</h4>
                      {item.lines.map((line, j) => (
                        <p key={j} className="text-sm text-white/60">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-3"
              >
                <Card className="glass-card bg-[#050d14]/80 border-white/10 overflow-hidden">
                  <CardContent className="p-8 md:p-10">
                    <form onSubmit={handleContactSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-white/70 mb-2">
                            Your Name
                          </label>
                          <Input
                            data-testid="input-contact-name"
                            value={contactForm.name}
                            onChange={(e) =>
                              setContactForm({
                                ...contactForm,
                                name: e.target.value,
                              })
                            }
                            placeholder="Jane Doe"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-12 rounded-xl focus-visible:ring-[#00c9b1]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-white/70 mb-2">
                            Email Address
                          </label>
                          <Input
                            data-testid="input-contact-email"
                            type="email"
                            value={contactForm.email}
                            onChange={(e) =>
                              setContactForm({
                                ...contactForm,
                                email: e.target.value,
                              })
                            }
                            placeholder="you@email.com"
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-12 rounded-xl focus-visible:ring-[#00c9b1]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/70 mb-2">
                          Your Message
                        </label>
                        <Textarea
                          data-testid="input-contact-message"
                          value={contactForm.message}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              message: e.target.value,
                            })
                          }
                          placeholder="Tell us how we can help you on your wellness journey..."
                          rows={6}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl focus-visible:ring-[#00c9b1] resize-none"
                        />
                      </div>
                      <Button
                        type="submit"
                        size="lg"
                        data-testid="button-contact-submit"
                        className="w-full bg-[#00c9b1] hover:bg-[#00a894] text-black font-bold rounded-full h-14 text-base glow-effect"
                      >
                        Send Message
                        <Send className="w-4 h-4 ml-2" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
