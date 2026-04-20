import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRegisterUser, getGetMeQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Sparkles, Star, Crown } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { StarryBackground } from "@/components/StarryBackground";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/Logo";

const step1Schema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().optional(),
});

export default function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<z.infer<typeof step1Schema> | null>(null);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const registerMutation = useRegisterUser();

  const form = useForm<z.infer<typeof step1Schema>>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phone: "",
    },
  });

  const onStep1Submit = (values: z.infer<typeof step1Schema>) => {
    setFormData(values);
    setStep(2);
  };

  const handleRegister = (membershipType: "basic" | "premium" | "vip") => {
    if (!formData) return;

    // The API doesn't accept membershipType in register body currently,
    // so we just register and maybe update it later if needed.
    // For now, we proceed with registration.
    registerMutation.mutate(
      { data: { ...formData } },
      {
        onSuccess: (response) => {
          queryClient.setQueryData(getGetMeQueryKey(), response.member);
          toast({
            title: "Welcome to CALMA BG",
            description: "Your sanctuary awaits.",
          });
          setLocation("/dashboard");
        },
        onError: (error) => {
          toast({
            title: "Registration failed",
            description: error.error || "An error occurred.",
            variant: "destructive",
          });
          setStep(1);
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />

      <main className="flex-grow z-10 flex items-center justify-center py-24 px-4">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-md"
            >
              <div className="glass-card bg-[#050d14]/80 border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#00c9b1] rounded-full blur-[100px] opacity-20 pointer-events-none" />
                
                <div className="text-center mb-8 relative z-10">
                  <div className="flex justify-center mb-6">
                    <Logo className="h-10" />
                  </div>
                  <h1 className="text-2xl font-bold mb-2">Begin Your Journey</h1>
                  <p className="text-white/60">Create your account to start transforming your mind & body.</p>
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onStep1Submit)} className="space-y-4 relative z-10">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">First Name</FormLabel>
                            <FormControl>
                              <Input className="bg-white/5 border-white/10 text-white h-11 focus-visible:ring-[#00c9b1]" {...field} />
                            </FormControl>
                            <FormMessage className="text-red-400 text-xs" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">Last Name</FormLabel>
                            <FormControl>
                              <Input className="bg-white/5 border-white/10 text-white h-11 focus-visible:ring-[#00c9b1]" {...field} />
                            </FormControl>
                            <FormMessage className="text-red-400 text-xs" />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Email</FormLabel>
                          <FormControl>
                            <Input type="email" className="bg-white/5 border-white/10 text-white h-11 focus-visible:ring-[#00c9b1]" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400 text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Phone (Optional)</FormLabel>
                          <FormControl>
                            <Input type="tel" className="bg-white/5 border-white/10 text-white h-11 focus-visible:ring-[#00c9b1]" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400 text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Password</FormLabel>
                          <FormControl>
                            <Input type="password" className="bg-white/5 border-white/10 text-white h-11 focus-visible:ring-[#00c9b1]" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400 text-xs" />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full h-12 mt-6 bg-[#00c9b1] hover:bg-[#00a894] text-black font-bold text-lg rounded-xl transition-all glow-effect"
                    >
                      Continue
                    </Button>
                  </form>
                </Form>

                <div className="mt-8 text-center text-sm text-white/60 relative z-10">
                  Already have an account?{" "}
                  <Link href="/login" className="text-[#00c9b1] hover:underline font-semibold">
                    Log in
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full max-w-4xl"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Choose Your <span className="text-[#00c9b1]">Path</span></h2>
                <p className="text-white/60 text-lg">Select the membership that fits your wellness goals.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { id: "basic", title: "Basic", icon: Sparkles, color: "#00c9b1", desc: "Perfect for beginners. Access to standard yoga and pilates classes." },
                  { id: "premium", title: "Premium", icon: Star, color: "#FF9D00", desc: "For the dedicated. Unlimited classes and priority booking." },
                  { id: "vip", title: "VIP", icon: Crown, color: "#00FF88", desc: "The ultimate experience. Includes private sessions and exclusive events." }
                ].map((plan) => (
                  <motion.div
                    key={plan.id}
                    whileHover={{ y: -5 }}
                    className="glass-card bg-[#050d14]/80 border-white/10 rounded-3xl p-8 flex flex-col relative overflow-hidden group cursor-pointer"
                    onClick={() => handleRegister(plan.id as any)}
                  >
                    <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: plan.color }} />
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                      <plan.icon className="w-8 h-8" style={{ color: plan.color }} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-white">{plan.title}</h3>
                    <p className="text-white/60 mb-8 flex-grow">{plan.desc}</p>
                    
                    <Button 
                      disabled={registerMutation.isPending}
                      className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all rounded-full"
                      style={{ 
                        '--hover-bg': plan.color,
                        '--hover-text': '#000'
                      } as any}
                    >
                      {registerMutation.isPending ? "Creating..." : "Select Plan"}
                    </Button>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-8">
                <Button variant="ghost" onClick={() => setStep(1)} className="text-white/60 hover:text-white">
                  ← Back to details
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
