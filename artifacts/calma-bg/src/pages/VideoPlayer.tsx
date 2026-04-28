import { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "wouter";
import ReactPlayer from "react-player";
import { motion } from "framer-motion";
import { Lock, ArrowLeft, ShieldCheck, Sparkles, PlayCircle } from "lucide-react";
import { useCheckClassAccess, useGetClass, getCheckClassAccessQueryKey, getGetClassQueryKey, useCreateBooking, getListBookingsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StarryBackground } from "@/components/StarryBackground";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { formatEUR, formatUSD } from "@/lib/utils";
import { format } from "date-fns";

export default function VideoPlayer() {
  const params = useParams<{ sessionId: string }>();
  const sessionId = parseInt(params.sessionId ?? "0", 10);
  const [, setLocation] = useLocation();
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isPlaying, setIsPlaying] = useState(false);

  const { data: classRow, isLoading: classLoading } = useGetClass(sessionId, {
    query: { queryKey: getGetClassQueryKey(sessionId), enabled: !isNaN(sessionId) && sessionId > 0 },
  });

  const { data: access, isLoading: accessLoading, refetch } = useCheckClassAccess(sessionId, {
    query: {
      queryKey: getCheckClassAccessQueryKey(sessionId),
      enabled: !isNaN(sessionId) && sessionId > 0,
    },
  });

  const createBooking = useCreateBooking();

  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/login");
    }
  }, [user, authLoading, setLocation]);

  const handleUnlock = () => {
    if (!classRow) return;
    createBooking.mutate(
      { data: { classId: classRow.id } },
      {
        onSuccess: () => {
          toast({
            title: "Access unlocked",
            description: "Enjoy your session — your video is ready.",
          });
          queryClient.invalidateQueries({ queryKey: getListBookingsQueryKey() });
          refetch();
        },
        onError: (e: any) => {
          toast({
            title: "Could not unlock",
            description: e?.error || "Something went wrong.",
            variant: "destructive",
          });
        },
      },
    );
  };

  const loading = authLoading || classLoading || accessLoading;

  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />

      <main className="flex-grow z-10 pt-28 pb-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <Link href="/dashboard">
            <Button
              variant="ghost"
              size="sm"
              className="text-white/60 hover:text-white hover:bg-white/5 mb-6"
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
            </Button>
          </Link>

          {loading ? (
            <div className="flex justify-center py-32">
              <div className="animate-spin w-10 h-10 border-2 border-[#00c9b1] border-t-transparent rounded-full" />
            </div>
          ) : !classRow ? (
            <div className="glass-card border border-white/10 bg-[#050d14]/80 rounded-2xl p-12 text-center">
              <h1 className="text-2xl font-bold mb-2">Session not found</h1>
              <p className="text-white/60">We couldn't find this session in our library.</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card border border-white/10 bg-[#050d14]/80 rounded-2xl overflow-hidden"
            >
              <div className="relative aspect-video bg-black">
                {access?.hasAccess && access.videoUrl ? (
                  <>
                    <ReactPlayer
                      src={access.videoUrl}
                      width="100%"
                      height="100%"
                      controls
                      playing={isPlaying}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      data-testid="video-player"
                    />
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/50 transition-colors"
                        data-testid="button-play-overlay"
                      >
                        <PlayCircle className="w-20 h-20 text-[#00c9b1] drop-shadow-[0_0_24px_rgba(0,201,177,0.6)]" />
                      </button>
                    )}
                  </>
                ) : access?.hasAccess && !access.videoUrl ? (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0a1825] to-[#050d14] text-center px-8"
                    data-testid="empty-video"
                  >
                    <Sparkles className="w-12 h-12 text-[#00c9b1] mb-4" />
                    <h2 className="text-xl font-bold mb-2">You're all set</h2>
                    <p className="text-white/60 max-w-md">
                      Your access is confirmed. The on-demand video for this session will appear here once the instructor uploads it.
                    </p>
                  </div>
                ) : (
                  <LockScreen
                    reason={access?.reason ?? "This content is available to members who have booked the session."}
                    priceInCents={access?.priceInCents ?? classRow.priceInCents}
                    onUnlock={handleUnlock}
                    isLoading={createBooking.isPending}
                  />
                )}
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#00c9b1]/20 text-[#00c9b1] capitalize font-medium">
                    {classRow.type}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/70 capitalize">
                    {classRow.level}
                  </span>
                  {access?.hasAccess && (
                    <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 inline-flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Access granted
                    </span>
                  )}
                </div>

                <h1 className="text-3xl md:text-4xl font-bold">{classRow.title}</h1>
                <p className="text-white/70 leading-relaxed">{classRow.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-white/10">
                  <Stat label="Instructor" value={classRow.instructorName} />
                  <Stat label="Duration" value={`${classRow.durationMinutes} min`} />
                  <Stat label="Scheduled" value={format(new Date(classRow.scheduledAt), "MMM d, h:mm a")} />
                  <Stat label="Price" value={formatEUR(classRow.priceInCents)} hint={formatUSD(classRow.priceInCents)} />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div>
      <div className="text-xs text-white/40 uppercase tracking-wider">{label}</div>
      <div className="text-sm font-medium text-white mt-1">{value}</div>
      {hint && <div className="text-xs text-white/40">{hint}</div>}
    </div>
  );
}

function LockScreen({
  reason,
  priceInCents,
  onUnlock,
  isLoading,
}: {
  reason: string;
  priceInCents: number;
  onUnlock: () => void;
  isLoading: boolean;
}) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center text-center px-8 py-10 bg-gradient-to-br from-[#0a1825] via-[#050d14] to-[#0a1825]"
      data-testid="lock-screen"
    >
      <div className="w-20 h-20 rounded-full bg-[#00c9b1]/15 border border-[#00c9b1]/30 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(0,201,177,0.25)]">
        <Lock className="w-9 h-9 text-[#00c9b1]" />
      </div>
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Premium content</h2>
      <p className="text-white/60 max-w-md mb-6">{reason}</p>
      <div className="mb-6">
        <div className="text-3xl font-bold text-white">{formatEUR(priceInCents)}</div>
        <div className="text-sm text-white/50">≈ {formatUSD(priceInCents)} · one-time</div>
      </div>
      <Button
        size="lg"
        onClick={onUnlock}
        disabled={isLoading}
        className="bg-[#00c9b1] text-black hover:bg-[#00a894] glow-effect rounded-full px-8"
        data-testid="button-unlock"
      >
        {isLoading ? "Processing..." : "Unlock Access"}
      </Button>
      <p className="text-xs text-white/40 mt-4">Secure simulated checkout · cancel anytime</p>
    </div>
  );
}
