import { useState, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useLocation } from "wouter";
import {
  useListClasses,
  useListBookings,
  useGetStudioStats,
  getListClassesQueryKey,
  getListBookingsQueryKey,
  getGetStudioStatsQueryKey,
} from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StarryBackground } from "@/components/StarryBackground";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComp } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  format,
  isAfter,
  isBefore,
  startOfDay,
  endOfDay,
  addDays,
  endOfWeek,
  endOfMonth,
} from "date-fns";
import {
  Calendar,
  User,
  Activity,
  ArrowRight,
  CalendarDays,
  Filter,
  PlayCircle,
} from "lucide-react";
import { motion } from "framer-motion";

type RangePreset = "week" | "twoWeeks" | "month" | "custom";

export default function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [range, setRange] = useState<RangePreset>("week");
  const [customDate, setCustomDate] = useState<Date | undefined>(undefined);

  const { data: allClasses, isLoading: classesLoading } = useListClasses(undefined, {
    query: { queryKey: getListClassesQueryKey() },
  });

  const { data: bookings } = useListBookings({
    query: { queryKey: getListBookingsQueryKey() },
  });

  const { data: stats, isLoading: statsLoading } = useGetStudioStats({
    query: { queryKey: getGetStudioStatsQueryKey() },
  });

  const filteredClasses = useMemo(() => {
    if (!allClasses) return [];
    const now = new Date();
    let endDate: Date;

    if (range === "custom" && customDate) {
      const dayStart = startOfDay(customDate);
      const dayEnd = endOfDay(customDate);
      return allClasses
        .filter((c) => {
          const d = new Date(c.scheduledAt);
          return isAfter(d, dayStart) && isBefore(d, dayEnd);
        })
        .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
    }

    if (range === "week") endDate = endOfWeek(now, { weekStartsOn: 1 });
    else if (range === "twoWeeks") endDate = addDays(now, 14);
    else endDate = endOfMonth(now);

    return allClasses
      .filter((c) => {
        const d = new Date(c.scheduledAt);
        return isAfter(d, now) && isBefore(d, endDate);
      })
      .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
  }, [allClasses, range, customDate]);

  if (authLoading)
    return (
      <div className="min-h-screen bg-[#050d14] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#00c9b1] border-t-transparent rounded-full"></div>
      </div>
    );
  if (!user) {
    setLocation("/login");
    return null;
  }

  const nextBooking = bookings?.find(
    (b) => b.status === "confirmed" && new Date(b.class?.scheduledAt!) > new Date()
  );

  const rangeLabel = {
    week: "This Week",
    twoWeeks: "Next 2 Weeks",
    month: "This Month",
    custom: customDate ? format(customDate, "MMM d, yyyy") : "Pick a date",
  }[range];

  return (
    <div className="min-h-screen bg-[#050d14] text-white flex flex-col relative overflow-hidden">
      <StarryBackground />
      <Navbar />

      <main className="flex-grow z-10 pt-32 pb-24 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, <span className="text-[#00c9b1]">{user.firstName}</span>
              </h1>
              <p className="text-white/60">Your wellness journey continues today.</p>
            </div>
            <div className="flex gap-3">
              <Link href="/profile">
                <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10">
                  Profile Settings
                </Button>
              </Link>
              <Link href="/classes">
                <Button className="bg-[#00c9b1] text-black hover:bg-[#00a894] glow-effect">
                  Book New Session
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="glass-card border-white/10 bg-[#050d14]/80 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00c9b1] to-[#FF9D00]"></div>
                  <CardHeader>
                    <CardTitle className="text-lg text-white">Your Next Session</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {nextBooking && nextBooking.class ? (
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{nextBooking.class.title}</h3>
                          <p className="text-sm text-[#00c9b1] capitalize">{nextBooking.class.type}</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 space-y-3">
                          <div className="flex items-center text-sm text-white/80">
                            <Calendar className="w-4 h-4 mr-3 text-white/50" />
                            {format(new Date(nextBooking.class.scheduledAt), "EEEE, MMM d at h:mm a")}
                          </div>
                          <div className="flex items-center text-sm text-white/80">
                            <User className="w-4 h-4 mr-3 text-white/50" />
                            {nextBooking.class.instructorName}
                          </div>
                          <div className="flex items-center text-sm text-white/80">
                            <Activity className="w-4 h-4 mr-3 text-white/50" />
                            {nextBooking.class.durationMinutes} Minutes
                          </div>
                        </div>
                        <Link href={`/video/${nextBooking.class.id}`}>
                          <Button
                            className="w-full bg-[#00c9b1] text-black hover:bg-[#00a894] glow-effect rounded-full"
                            data-testid="button-watch-next"
                          >
                            <PlayCircle className="w-4 h-4 mr-2" /> Watch / Join Session
                          </Button>
                        </Link>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                          <Calendar className="w-8 h-8 text-white/20" />
                        </div>
                        <p className="text-white/60 mb-4">No upcoming sessions</p>
                        <Link href="/classes">
                          <Button variant="link" className="text-[#00c9b1] p-0 h-auto">
                            Find a class →
                          </Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {!statsLoading && stats && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="glass-card border-white/10 bg-[#050d14]/80">
                    <CardHeader>
                      <CardTitle className="text-lg text-white">Studio Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center p-3 rounded-xl bg-white/5">
                        <span className="text-white/60 text-sm">Active Members</span>
                        <span className="font-bold text-white">{stats.totalMembers}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-xl bg-white/5">
                        <span className="text-white/60 text-sm">Classes This Week</span>
                        <span className="font-bold text-white">{stats.totalClasses}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-xl bg-white/5">
                        <span className="text-white/60 text-sm">Active Bookings</span>
                        <span className="font-bold text-white">{stats.activeBookings}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>

            {/* Right Column: Upcoming Classes with Filter */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="glass-card border-white/10 bg-[#050d14]/80 h-full">
                  <CardHeader className="border-b border-white/5 pb-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-xl text-white">Upcoming Sessions</CardTitle>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#00c9b1]/20 text-[#00c9b1] font-medium">
                          {rangeLabel}
                        </span>
                      </div>
                      <Link href="/classes">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#00c9b1] hover:text-[#00a894] hover:bg-transparent"
                        >
                          View All <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>

                    {/* Filter buttons */}
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      <Filter className="w-4 h-4 text-white/40" />
                      {(
                        [
                          { key: "week", label: "This Week" },
                          { key: "twoWeeks", label: "Next 2 Weeks" },
                          { key: "month", label: "This Month" },
                        ] as { key: RangePreset; label: string }[]
                      ).map((opt) => (
                        <Button
                          key={opt.key}
                          size="sm"
                          variant={range === opt.key ? "default" : "outline"}
                          onClick={() => {
                            setRange(opt.key);
                            setCustomDate(undefined);
                          }}
                          data-testid={`button-range-${opt.key}`}
                          className={`rounded-full text-xs h-8 px-4 ${
                            range === opt.key
                              ? "bg-[#00c9b1] text-black hover:bg-[#00a894]"
                              : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {opt.label}
                        </Button>
                      ))}

                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            size="sm"
                            variant={range === "custom" ? "default" : "outline"}
                            data-testid="button-range-custom"
                            className={`rounded-full text-xs h-8 px-4 gap-1.5 ${
                              range === "custom"
                                ? "bg-[#00c9b1] text-black hover:bg-[#00a894]"
                                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <CalendarDays className="w-3.5 h-3.5" />
                            {range === "custom" && customDate
                              ? format(customDate, "MMM d")
                              : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          align="end"
                          className="w-auto p-0 bg-[#050d14] border-white/10"
                        >
                          <CalendarComp
                            mode="single"
                            selected={customDate}
                            onSelect={(d) => {
                              if (d) {
                                setCustomDate(d);
                                setRange("custom");
                              }
                            }}
                            disabled={(d) => d < startOfDay(new Date())}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-6">
                    {classesLoading ? (
                      <div className="flex justify-center py-10">
                        <div className="animate-spin w-6 h-6 border-2 border-[#00c9b1] border-t-transparent rounded-full"></div>
                      </div>
                    ) : filteredClasses.length > 0 ? (
                      <div className="space-y-4">
                        {filteredClasses.map((cls) => (
                          <div
                            key={cls.id}
                            data-testid={`card-upcoming-${cls.id}`}
                            className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                          >
                            <div className="flex items-center gap-4 mb-4 sm:mb-0">
                              <div className="w-12 h-12 rounded-lg bg-[#00c9b1]/20 flex flex-col items-center justify-center text-[#00c9b1] shrink-0">
                                <span className="text-xs font-bold">
                                  {format(new Date(cls.scheduledAt), "MMM")}
                                </span>
                                <span className="text-lg font-bold leading-none">
                                  {format(new Date(cls.scheduledAt), "d")}
                                </span>
                              </div>
                              <div>
                                <h4 className="font-bold text-white">{cls.title}</h4>
                                <div className="text-sm text-white/50 flex items-center gap-2 mt-1 flex-wrap">
                                  <span>{format(new Date(cls.scheduledAt), "EEE, h:mm a")}</span>
                                  <span>•</span>
                                  <span className="capitalize">{cls.type}</span>
                                  <span>•</span>
                                  <span>{cls.instructorName}</span>
                                </div>
                              </div>
                            </div>
                            <Link href={`/video/${cls.id}`}>
                              <Button
                                variant="outline"
                                size="sm"
                                className="bg-transparent border-white/20 text-white hover:bg-white/10 w-full sm:w-auto"
                                data-testid={`button-open-${cls.id}`}
                              >
                                <PlayCircle className="w-4 h-4 mr-1.5" /> Open
                              </Button>
                            </Link>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10 text-white/50">
                        No classes scheduled for this period.
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
