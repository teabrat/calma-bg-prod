import { useEffect, useState, FormEvent } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  useAdminCreateClass,
  useListClasses,
  getListClassesQueryKey,
  getGetStudioStatsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StarryBackground } from "@/components/StarryBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Plus, ShieldAlert, Video, Users, Tag } from "lucide-react";
import { format } from "date-fns";
import { formatEUR } from "@/lib/utils";

interface FormState {
  title: string;
  type: "yoga" | "pilates" | "private";
  level: "beginner" | "intermediate" | "advanced" | "all";
  description: string;
  instructorName: string;
  scheduledAt: string;
  durationMinutes: number;
  maxCapacity: number;
  priceInCents: number;
  imageUrl: string;
  videoUrl: string;
}

const emptyForm = (): FormState => ({
  title: "",
  type: "yoga",
  level: "all",
  description: "",
  instructorName: "",
  scheduledAt: "",
  durationMinutes: 60,
  maxCapacity: 12,
  priceInCents: 2500,
  imageUrl: "",
  videoUrl: "",
});

export default function AdminDashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [form, setForm] = useState<FormState>(emptyForm());
  const [priceEUR, setPriceEUR] = useState("25.00");

  const adminCreate = useAdminCreateClass();
  const { data: classes } = useListClasses(undefined, {
    query: { queryKey: getListClassesQueryKey() },
  });

  useEffect(() => {
    if (!authLoading && !user) setLocation("/login");
  }, [user, authLoading, setLocation]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#050d14] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#00c9b1] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  if (!user.isAdmin) {
    return (
      <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
        <StarryBackground />
        <Navbar />
        <main className="flex-grow z-10 flex items-center justify-center px-4">
          <div className="glass-card border border-white/10 bg-[#050d14]/80 rounded-2xl p-12 text-center max-w-md">
            <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-5">
              <ShieldAlert className="w-8 h-8 text-rose-400" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Admin access required</h1>
            <p className="text-white/60 mb-6">
              This area is reserved for studio administrators. Please contact us if you believe you should have access.
            </p>
            <Button
              onClick={() => setLocation("/dashboard")}
              className="bg-[#00c9b1] text-black hover:bg-[#00a894] rounded-full"
              data-testid="button-back-dashboard"
            >
              Back to Dashboard
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.scheduledAt || !form.description || !form.instructorName) {
      toast({ title: "Missing fields", description: "Please fill out all required fields.", variant: "destructive" });
      return;
    }

    adminCreate.mutate(
      {
        data: {
          title: form.title,
          type: form.type,
          level: form.level,
          description: form.description,
          instructorName: form.instructorName,
          scheduledAt: new Date(form.scheduledAt).toISOString(),
          durationMinutes: Number(form.durationMinutes),
          maxCapacity: Number(form.maxCapacity),
          priceInCents: Number(form.priceInCents),
          imageUrl: form.imageUrl || undefined,
          videoUrl: form.videoUrl || undefined,
        },
      },
      {
        onSuccess: () => {
          toast({ title: "Session created", description: "Your new session is live." });
          queryClient.invalidateQueries({ queryKey: getListClassesQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetStudioStatsQueryKey() });
          setForm(emptyForm());
          setPriceEUR("25.00");
        },
        onError: (e: any) => {
          toast({
            title: "Could not create session",
            description: e?.error || "Something went wrong.",
            variant: "destructive",
          });
        },
      },
    );
  };

  const upcoming = (classes ?? []).slice().sort((a, b) =>
    new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime(),
  );

  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />
      <main className="flex-grow z-10 pt-28 pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#00c9b1] mb-2">
                <ShieldAlert className="w-3.5 h-3.5" /> Admin
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-1">Sessions Management</h1>
              <p className="text-white/60">Create new sessions and manage your studio's content library.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="xl:col-span-3"
            >
              <Card className="glass-card border-white/10 bg-[#050d14]/80">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <Plus className="w-5 h-5 text-[#00c9b1]" /> New Session
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label htmlFor="title" className="text-white/80">Title *</Label>
                      <Input
                        id="title"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="e.g. Sunset Vinyasa Flow"
                        className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/30"
                        data-testid="input-title"
                      />
                    </div>

                    <div>
                      <Label htmlFor="description" className="text-white/80">Description *</Label>
                      <Textarea
                        id="description"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        placeholder="Describe the experience..."
                        rows={4}
                        className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/30 resize-none"
                        data-testid="input-description"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="instructorName" className="text-white/80">Instructor *</Label>
                        <Input
                          id="instructorName"
                          value={form.instructorName}
                          onChange={(e) => setForm({ ...form, instructorName: e.target.value })}
                          placeholder="e.g. Mira Petrova"
                          className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/30"
                          data-testid="input-instructor"
                        />
                      </div>
                      <div>
                        <Label htmlFor="scheduledAt" className="text-white/80">Date & Time *</Label>
                        <Input
                          id="scheduledAt"
                          type="datetime-local"
                          value={form.scheduledAt}
                          onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                          className="mt-1.5 bg-white/5 border-white/10 text-white"
                          data-testid="input-scheduled"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white/80">Type</Label>
                        <Select
                          value={form.type}
                          onValueChange={(v: any) => setForm({ ...form, type: v })}
                        >
                          <SelectTrigger className="mt-1.5 bg-white/5 border-white/10 text-white" data-testid="select-type">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-[#050d14] border-white/10 text-white">
                            <SelectItem value="yoga">Yoga</SelectItem>
                            <SelectItem value="pilates">Pilates</SelectItem>
                            <SelectItem value="private">Private</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-white/80">Level</Label>
                        <Select
                          value={form.level}
                          onValueChange={(v: any) => setForm({ ...form, level: v })}
                        >
                          <SelectTrigger className="mt-1.5 bg-white/5 border-white/10 text-white" data-testid="select-level">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-[#050d14] border-white/10 text-white">
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                            <SelectItem value="all">All Levels</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="duration" className="text-white/80">Duration (min)</Label>
                        <Input
                          id="duration"
                          type="number"
                          min={15}
                          value={form.durationMinutes}
                          onChange={(e) => setForm({ ...form, durationMinutes: parseInt(e.target.value) || 0 })}
                          className="mt-1.5 bg-white/5 border-white/10 text-white"
                          data-testid="input-duration"
                        />
                      </div>
                      <div>
                        <Label htmlFor="maxSpots" className="text-white/80">Max Spots</Label>
                        <Input
                          id="maxSpots"
                          type="number"
                          min={1}
                          value={form.maxCapacity}
                          onChange={(e) => setForm({ ...form, maxCapacity: parseInt(e.target.value) || 0 })}
                          className="mt-1.5 bg-white/5 border-white/10 text-white"
                          data-testid="input-max-spots"
                        />
                      </div>
                      <div>
                        <Label htmlFor="price" className="text-white/80">Price (EUR)</Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          min={0}
                          value={priceEUR}
                          onChange={(e) => {
                            setPriceEUR(e.target.value);
                            const cents = Math.round(parseFloat(e.target.value || "0") * 100);
                            setForm({ ...form, priceInCents: isNaN(cents) ? 0 : cents });
                          }}
                          className="mt-1.5 bg-white/5 border-white/10 text-white"
                          data-testid="input-price"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="imageUrl" className="text-white/80">Cover Image URL</Label>
                      <Input
                        id="imageUrl"
                        value={form.imageUrl}
                        onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                        placeholder="https://..."
                        className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/30"
                        data-testid="input-image-url"
                      />
                    </div>

                    <div>
                      <Label htmlFor="videoUrl" className="text-white/80 flex items-center gap-1.5">
                        <Video className="w-3.5 h-3.5" /> Video URL (Mux/Cloudinary/HLS)
                      </Label>
                      <Input
                        id="videoUrl"
                        value={form.videoUrl}
                        onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                        placeholder="https://stream.mux.com/...m3u8"
                        className="mt-1.5 bg-white/5 border-white/10 text-white placeholder:text-white/30 font-mono text-sm"
                        data-testid="input-video-url"
                      />
                      <p className="text-xs text-white/40 mt-1.5">
                        Members will only see the video after they book this session.
                      </p>
                    </div>

                    <div className="pt-2 flex gap-3">
                      <Button
                        type="submit"
                        disabled={adminCreate.isPending}
                        className="bg-[#00c9b1] text-black hover:bg-[#00a894] glow-effect rounded-full px-8"
                        data-testid="button-create-session"
                      >
                        {adminCreate.isPending ? "Creating..." : "Create Session"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => { setForm(emptyForm()); setPriceEUR("25.00"); }}
                        className="bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white rounded-full"
                        data-testid="button-reset"
                      >
                        Reset
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="xl:col-span-2 space-y-6"
            >
              <Card className="glass-card border-white/10 bg-[#050d14]/80">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#00c9b1]" /> Library Snapshot
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  <Stat label="Total sessions" value={String(classes?.length ?? 0)} />
                  <Stat
                    label="With video"
                    value={String((classes ?? []).filter((c) => !!c.videoUrl).length)}
                  />
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10 bg-[#050d14]/80">
                <CardHeader>
                  <CardTitle className="text-lg text-white">Recent Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  {upcoming.length === 0 ? (
                    <p className="text-white/50 text-sm py-6 text-center">No sessions yet.</p>
                  ) : (
                    <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                      {upcoming.slice(0, 10).map((c) => (
                        <div
                          key={c.id}
                          className="rounded-xl bg-white/5 border border-white/5 p-3 hover:bg-white/10 transition-colors"
                          data-testid={`admin-session-${c.id}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <h4 className="font-semibold text-sm text-white truncate">{c.title}</h4>
                              <div className="flex items-center gap-2 text-xs text-white/50 mt-0.5">
                                <Calendar className="w-3 h-3" />
                                {format(new Date(c.scheduledAt), "MMM d, h:mm a")}
                              </div>
                            </div>
                            {c.videoUrl && (
                              <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 inline-flex items-center gap-1">
                                <Video className="w-2.5 h-2.5" /> Video
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between mt-2 text-xs text-white/60">
                            <span className="inline-flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {c.currentEnrollment}/{c.maxCapacity}
                            </span>
                            <span className="font-medium text-white">{formatEUR(c.priceInCents)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 p-3">
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-white/50 mt-1">{label}</div>
    </div>
  );
}
