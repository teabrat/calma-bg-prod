import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";
import { useGetMemberProfile, useUpdateMemberProfile, getGetMemberProfileQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Navbar } from "@/components/Navbar";
import { StarryBackground } from "@/components/StarryBackground";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { User, Mail, Phone, Crown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const profileSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  phone: z.string().optional(),
});

export default function Profile() {
  const { user, isLoading: authLoading, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: profile, isLoading: profileLoading } = useGetMemberProfile({
    query: {
      queryKey: getGetMemberProfileQueryKey(),
      enabled: !!user,
    }
  });

  const updateProfile = useUpdateMemberProfile();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone || "",
      });
    }
  }, [profile, form]);

  if (authLoading || (user && profileLoading)) return <div className="min-h-screen bg-[#050d14] flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-[#00c9b1] border-t-transparent rounded-full"></div></div>;
  if (!user) {
    setLocation("/login");
    return null;
  }

  const onSubmit = (values: z.infer<typeof profileSchema>) => {
    updateProfile.mutate(
      { data: values },
      {
        onSuccess: (updatedProfile) => {
          queryClient.setQueryData(getGetMemberProfileQueryKey(), updatedProfile);
          toast({
            title: "Profile Updated",
            description: "Your information has been saved successfully.",
          });
        },
        onError: (error) => {
          toast({
            title: "Update Failed",
            description: "Could not update profile.",
            variant: "destructive"
          });
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />

      <main className="flex-grow z-10 pt-32 pb-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Profile <span className="text-[#00c9b1]">Settings</span></h1>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Left Column: Summary Card */}
            <div className="md:col-span-1">
              <Card className="glass-card border-white/10 bg-[#050d14]/80 text-center pb-4">
                <CardHeader className="pt-8">
                  <Avatar className="w-24 h-24 mx-auto border-4 border-[#050d14] shadow-[0_0_20px_rgba(0,201,177,0.3)]">
                    <AvatarImage src={profile?.avatarUrl || ""} />
                    <AvatarFallback className="bg-[#00c9b1] text-black text-2xl font-bold">
                      {profile?.firstName?.[0]}{profile?.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-xl mt-4 text-white">{profile?.firstName} {profile?.lastName}</CardTitle>
                  <p className="text-white/60 text-sm">{profile?.email}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF9D00]/20 border border-[#FF9D00]/30 text-[#FF9D00] text-sm font-semibold capitalize">
                    <Crown className="w-4 h-4" />
                    {profile?.membershipType} Member
                  </div>
                  
                  <div className="border-t border-white/10 pt-6 mt-6">
                    <Button 
                      variant="destructive" 
                      className="w-full bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30"
                      onClick={() => logout()}
                    >
                      Log Out
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Edit Form */}
            <div className="md:col-span-2">
              <Card className="glass-card border-white/10 bg-[#050d14]/80">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Personal Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80">First Name</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                                  <Input className="bg-white/5 border-white/10 text-white pl-10 focus-visible:ring-[#00c9b1]" {...field} />
                                </div>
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
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                                  <Input className="bg-white/5 border-white/10 text-white pl-10 focus-visible:ring-[#00c9b1]" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage className="text-red-400 text-xs" />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="space-y-2">
                        <FormLabel className="text-white/80">Email</FormLabel>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <Input disabled value={profile?.email || ""} className="bg-white/5 border-white/10 text-white/60 pl-10 cursor-not-allowed" />
                        </div>
                        <p className="text-xs text-white/40">Email cannot be changed.</p>
                      </div>

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white/80">Phone</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                                <Input className="bg-white/5 border-white/10 text-white pl-10 focus-visible:ring-[#00c9b1]" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage className="text-red-400 text-xs" />
                          </FormItem>
                        )}
                      />

                      <div className="pt-4 flex justify-end">
                        <Button 
                          type="submit" 
                          disabled={updateProfile.isPending}
                          className="bg-[#00c9b1] hover:bg-[#00a894] text-black font-semibold rounded-full px-8"
                        >
                          {updateProfile.isPending ? "Saving..." : "Save Changes"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
