import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLoginUser, getGetMeQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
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

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const loginMutation = useLoginUser();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    loginMutation.mutate(
      { data: values },
      {
        onSuccess: (response) => {
          queryClient.setQueryData(getGetMeQueryKey(), response.member);
          toast({
            title: "Welcome back!",
            description: "You have successfully logged in.",
          });
          setLocation("/dashboard");
        },
        onError: (error) => {
          toast({
            title: "Login failed",
            description: error.error || "Invalid email or password.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />

      <main className="flex-grow z-10 flex items-center justify-center py-24 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="glass-card bg-[#050d14]/80 border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            {/* Decorative glows */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#00c9b1] rounded-full blur-[100px] opacity-20 pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#FF9D00] rounded-full blur-[100px] opacity-10 pointer-events-none" />
            
            <div className="text-center mb-8 relative z-10">
              <div className="flex justify-center mb-6">
                <Logo className="h-10" />
              </div>
              <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
              <p className="text-white/60">Enter your details to access your sanctuary.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80">Email</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="your@email.com" 
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-12 px-4 focus-visible:ring-[#00c9b1]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80 flex justify-between">
                        <span>Password</span>
                        <a href="#" className="text-xs text-[#00c9b1] hover:underline">Forgot password?</a>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          type="password" 
                          placeholder="••••••••" 
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 h-12 px-4 focus-visible:ring-[#00c9b1]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-[#00c9b1] hover:bg-[#00a894] text-black font-bold text-lg rounded-xl transition-all glow-effect"
                  disabled={loginMutation.isPending}
                >
                  {loginMutation.isPending ? "Logging in..." : "Log In"}
                </Button>
              </form>
            </Form>

            <div className="mt-8 text-center text-sm text-white/60 relative z-10">
              Don't have an account?{" "}
              <Link href="/register" className="text-[#00c9b1] hover:underline font-semibold">
                Join our sanctuary
              </Link>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
