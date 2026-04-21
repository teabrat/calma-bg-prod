import { useState } from "react";
import { motion } from "framer-motion";
import { useListClasses, getListClassesQueryKey, useCreateBooking, getListBookingsQueryKey, getGetStudioStatsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Calendar, Clock, MapPin, User, Sparkles, CheckCircle2, Info } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StarryBackground } from "@/components/StarryBackground";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { ClassType, Class } from "@workspace/api-client-react/src/generated/api.schemas";
import { formatEUR, formatUSD } from "@/lib/utils";

export default function Classes() {
  const [filter, setFilter] = useState<ClassType | "all">("all");
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);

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
          setSelectedClass(null);
        },
        onError: (error: any) => {
          toast({
            title: "Failed to book",
            description: error?.error || "An error occurred.",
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
                    <p className="text-white/60 text-sm mb-4 line-clamp-2">{cls.description}</p>

                    <button
                      onClick={() => setSelectedClass(cls)}
                      data-testid={`button-learn-more-${cls.id}`}
                      className="self-start mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#00c9b1] hover:text-white px-3 py-1.5 rounded-full bg-[#00c9b1]/10 hover:bg-[#00c9b1]/20 border border-[#00c9b1]/30 hover:border-[#00c9b1]/60 transition-all"
                    >
                      <Info className="w-3 h-3" />
                      Learn More
                    </button>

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
                      <div>
                        <div className="text-xl font-bold text-white">
                          {formatEUR(cls.priceInCents)}
                        </div>
                        <div className="text-xs text-white/40">≈ {formatUSD(cls.priceInCents)}</div>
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

      {/* Class Detail Modal */}
      <Dialog open={!!selectedClass} onOpenChange={(open) => !open && setSelectedClass(null)}>
        <DialogContent className="max-w-2xl bg-[#050d14] border-[#00c9b1]/40 text-white p-0 overflow-hidden shadow-[0_0_60px_rgba(0,201,177,0.4)] rounded-2xl">
          {selectedClass && (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-[#00c9b1]/10 via-transparent to-[#FF9D00]/5 pointer-events-none" />
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#00c9b1]/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#FF9D00]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative h-56 overflow-hidden">
                <img
                  src={selectedClass.imageUrl || `https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80`}
                  alt={selectedClass.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050d14] via-[#050d14]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 flex gap-2">
                  <Badge className="bg-[#00c9b1] text-black capitalize font-semibold">
                    {selectedClass.type}
                  </Badge>
                  <Badge variant="outline" className="bg-black/50 border-white/30 text-white capitalize">
                    {selectedClass.level}
                  </Badge>
                </div>
              </div>

              <div className="relative px-8 pt-6 pb-8 max-h-[60vh] overflow-y-auto">
                <DialogHeader className="text-left">
                  <DialogTitle className="text-3xl font-bold text-white mb-2">
                    {selectedClass.title}
                  </DialogTitle>
                  <DialogDescription className="text-white/70 text-base leading-relaxed">
                    {selectedClass.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="grid sm:grid-cols-2 gap-3 mt-6">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                    <Calendar className="w-5 h-5 text-[#00c9b1] mt-0.5" />
                    <div>
                      <div className="text-xs text-white/50 uppercase tracking-wide">Date</div>
                      <div className="font-medium">{format(new Date(selectedClass.scheduledAt), "EEEE, MMM d, yyyy")}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                    <Clock className="w-5 h-5 text-[#00c9b1] mt-0.5" />
                    <div>
                      <div className="text-xs text-white/50 uppercase tracking-wide">Time</div>
                      <div className="font-medium">
                        {format(new Date(selectedClass.scheduledAt), "h:mm a")} · {selectedClass.durationMinutes} min
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                    <User className="w-5 h-5 text-[#FF9D00] mt-0.5" />
                    <div>
                      <div className="text-xs text-white/50 uppercase tracking-wide">Instructor</div>
                      <div className="font-medium">{selectedClass.instructorName}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                    <MapPin className="w-5 h-5 text-[#00FF88] mt-0.5" />
                    <div>
                      <div className="text-xs text-white/50 uppercase tracking-wide">Availability</div>
                      <div className="font-medium">
                        {selectedClass.maxCapacity - selectedClass.currentEnrollment} spots left
                        <span className="text-white/40 text-sm"> / {selectedClass.maxCapacity}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-5 rounded-xl bg-gradient-to-br from-[#00c9b1]/10 to-transparent border border-[#00c9b1]/20">
                  <div className="flex items-center gap-2 text-sm text-[#00c9b1] font-semibold mb-3">
                    <Sparkles className="w-4 h-4" />
                    What to Expect
                  </div>
                  <ul className="space-y-2">
                    {[
                      `${selectedClass.durationMinutes}-minute guided session`,
                      `Suitable for ${selectedClass.level} practitioners`,
                      "Mats, blocks, and props provided",
                      "Showers and changing rooms available",
                      "Arrive 10 minutes early for setup",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                        <CheckCircle2 className="w-4 h-4 text-[#00c9b1] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
                  <div>
                    <div className="text-3xl font-bold text-white">
                      {formatEUR(selectedClass.priceInCents)}
                    </div>
                    <div className="text-sm text-white/50">≈ {formatUSD(selectedClass.priceInCents)} USD · per session</div>
                  </div>
                  <Button
                    onClick={() => handleBook(selectedClass.id)}
                    disabled={selectedClass.currentEnrollment >= selectedClass.maxCapacity || createBooking.isPending}
                    size="lg"
                    data-testid="button-modal-book"
                    className="bg-[#00c9b1] hover:bg-[#00a894] text-black font-bold rounded-full px-8 h-12 glow-effect"
                  >
                    {createBooking.isPending
                      ? "Booking..."
                      : selectedClass.currentEnrollment >= selectedClass.maxCapacity
                      ? "Fully Booked"
                      : "Reserve My Spot"}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
