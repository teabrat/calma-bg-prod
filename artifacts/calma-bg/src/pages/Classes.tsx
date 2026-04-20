import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useListClasses, getListClassesQueryKey, useCreateBooking, getListBookingsQueryKey, getGetStudioStatsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Calendar, Clock, MapPin, User, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StarryBackground } from "@/components/StarryBackground";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { ClassType } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Classes() {
  const [filter, setFilter] = useState<ClassType | "all">("all");
  const { data: classes, isLoading } = useListClasses(
    filter === "all" ? undefined : { type: filter },
    { query: { queryKey: getListClassesQueryKey(filter === "all" ? undefined : { type: filter }) } }
  );

  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createBooking = useCreateBooking();

  const handleBook = (classId: number) => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to book a session.",
        variant: "destructive",
      });
      return;
    }

    createBooking.mutate(
      { data: { classId } },
      {
        onSuccess: () => {
          toast({
            title: "Session Booked!",
            description: "Your spot has been reserved. See you there!",
          });
          queryClient.invalidateQueries({ queryKey: getListBookingsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getListClassesQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetStudioStatsQueryKey() });
        },
        onError: (error) => {
          toast({
            title: "Failed to book",
            description: error.error || "An error occurred.",
            variant: "destructive",
          });
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />

      <main className="flex-grow z-10 pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our <span className="text-[#00c9b1]">Classes</span></h1>
            <p className="text-white/60 text-lg">
              Explore our schedule and find the perfect session for your wellness journey.
            </p>
          </div>

          <div className="flex justify-center mb-12 gap-2 flex-wrap">
            {(["all", "yoga", "pilates", "private"] as const).map((type) => (
              <Button
                key={type}
                variant={filter === type ? "default" : "outline"}
                onClick={() => setFilter(type)}
                className={`rounded-full px-6 capitalize ${
                  filter === type 
                    ? "bg-[#00c9b1] text-black hover:bg-[#00a894]" 
                    : "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white"
                }`}
              >
                {type}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00c9b1]"></div>
            </div>
          ) : classes && classes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {classes.map((cls, index) => (
                <motion.div
                  key={cls.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card rounded-2xl overflow-hidden flex flex-col border border-white/10 bg-[#050d14]/80"
                >
                  <div className="h-48 relative">
                    <img 
                      src={cls.imageUrl || `https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80`} 
                      alt={cls.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050d14] to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className="bg-[#00c9b1]/80 hover:bg-[#00c9b1] text-black capitalize">
                        {cls.type}
                      </Badge>
                      <Badge variant="outline" className="bg-black/50 border-white/20 text-white capitalize">
                        {cls.level}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold mb-2 text-white">{cls.title}</h3>
                    <p className="text-white/60 text-sm mb-6 line-clamp-2">{cls.description}</p>
                    
                    <div className="space-y-3 mb-8 flex-grow">
                      <div className="flex items-center text-sm text-white/70">
                        <Calendar className="w-4 h-4 mr-3 text-[#00c9b1]" />
                        {format(new Date(cls.scheduledAt), "EEEE, MMMM d, yyyy")}
                      </div>
                      <div className="flex items-center text-sm text-white/70">
                        <Clock className="w-4 h-4 mr-3 text-[#00c9b1]" />
                        {format(new Date(cls.scheduledAt), "h:mm a")} ({cls.durationMinutes} min)
                      </div>
                      <div className="flex items-center text-sm text-white/70">
                        <User className="w-4 h-4 mr-3 text-[#00c9b1]" />
                        {cls.instructorName}
                      </div>
                      <div className="flex items-center text-sm text-white/70">
                        <MapPin className="w-4 h-4 mr-3 text-[#00c9b1]" />
                        {cls.currentEnrollment} / {cls.maxCapacity} spots filled
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                      <div className="text-xl font-bold text-white">
                        ₣ {(cls.priceInCents / 100).toFixed(2)}
                      </div>
                      <Button 
                        onClick={() => handleBook(cls.id)}
                        disabled={cls.currentEnrollment >= cls.maxCapacity || createBooking.isPending}
                        className="bg-[#00c9b1] hover:bg-[#00a894] text-black rounded-full"
                      >
                        {createBooking.isPending ? "Booking..." : cls.currentEnrollment >= cls.maxCapacity ? "Full" : "Book Now"}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass-panel rounded-3xl">
              <h3 className="text-2xl font-bold mb-2">No classes found</h3>
              <p className="text-white/60">Try changing your filters or check back later.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
