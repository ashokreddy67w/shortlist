import { useState, useRef } from "react";
import { MapPin, Star, Briefcase, X, Heart, ChevronLeft, ChevronRight, Check, Info } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  PanInfo,
} from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const SWIPE_THRESHOLD = 100;

const talents = [
  {
    id: 1,
    name: "Arjun Reddy",
    age: 24,
    role: "Actor",
    location: "Madhapur, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY2MzI2MXww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    projects: 8,
    skills: ["Acting", "Action Sequences", "Telugu Dialogue"],
    experience: "5 short films, 2 commercials",
    availability: "Full-time",
    badge: "Top Rated",
  },
  {
    id: 2,
    name: "Sai Kiran",
    age: 22,
    role: "Dancer",
    location: "Kukatpally, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpb3J0cmFpdCUyMGluZGlhbiUyMG1hbnxlbnwxfHx8fDE3NzM2NjMyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    projects: 12,
    skills: ["Classical Dance", "Contemporary", "Choreography"],
    experience: "6 music videos, 10 stage shows",
    availability: "Evenings & Weekends",
    badge: "Verified",
  },
  {
    id: 3,
    name: "Vikram Varma",
    age: 28,
    role: "Cameraman",
    location: "Gachibowli, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM2NjMyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5.0,
    projects: 15,
    skills: ["Cinematography", "Color Grading", "Drone Operation"],
    experience: "3 feature films, 20+ commercials",
    availability: "Full-time",
    badge: "Elite",
  },
  {
    id: 4,
    name: "Priya Sharma",
    age: 25,
    role: "Actress",
    location: "Banjara Hills, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY2MzI2MnwA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    projects: 10,
    skills: ["Acting", "Dance", "Voice Acting"],
    experience: "4 short films, 3 web series",
    availability: "Flexible",
    badge: "Rising Star",
  },
  {
    id: 5,
    name: "Karthik Reddy",
    age: 26,
    role: "Editor",
    location: "Secunderabad, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3MzY2MzI2M3wA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    projects: 18,
    skills: ["Video Editing", "VFX", "Sound Design"],
    experience: "5 feature films, 30+ commercials",
    availability: "Full-time",
    badge: "Top Rated",
  },
];

function TalentCard({
  talent,
  onSwipe,
  isTop,
  stackOffset,
}: {
  talent: (typeof talents)[0];
  onSwipe: (dir: "left" | "right") => void;
  isTop: boolean;
  stackOffset: number;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const passOpacity = useTransform(x, [-100, -20], [1, 0]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      onSwipe("right");
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      onSwipe("left");
    }
  };

  const cardStyle = !isTop
    ? {
        scale: 1 - stackOffset * 0.05,
        y: stackOffset * 12,
        opacity: 1 - stackOffset * 0.15,
      }
    : {};

  return (
    <motion.div
      style={isTop ? { x, rotate } : cardStyle}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={isTop ? handleDragEnd : undefined}
      className={`absolute w-full max-w-sm ${isTop ? "cursor-grab active:cursor-grabbing" : ""}`}
      animate={!isTop ? cardStyle : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl select-none">
        {/* Image */}
        <div className="relative h-80 sm:h-96 bg-zinc-800">
          <ImageWithFallback
            src={talent.image}
            alt={talent.name}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent" />

          {/* Badge */}
          <div className="absolute top-4 left-4 bg-amber-500 text-zinc-900 px-3 py-1 rounded-full text-xs">
            {talent.badge}
          </div>

          {/* Rating */}
          <div className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur-sm text-zinc-100 px-3 py-1 rounded-full text-sm flex items-center gap-1 border border-zinc-700">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            {talent.rating}
          </div>

          {/* Like/Pass Overlays */}
          {isTop && (
            <>
              <motion.div
                style={{ opacity: likeOpacity }}
                className="absolute top-6 left-6 border-4 border-green-500 text-green-500 px-4 py-1 rounded-xl rotate-[-15deg]"
              >
                <span className="text-xl">LIKE</span>
              </motion.div>
              <motion.div
                style={{ opacity: passOpacity }}
                className="absolute top-6 right-6 border-4 border-red-500 text-red-500 px-4 py-1 rounded-xl rotate-[15deg]"
              >
                <span className="text-xl">PASS</span>
              </motion.div>
            </>
          )}

          {/* Name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl text-white mb-0.5">{talent.name}</h2>
                <p className="text-zinc-300 text-sm">
                  {talent.role} · {talent.age} yrs
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg text-amber-500">{talent.projects}</div>
                <div className="text-xs text-zinc-400">Projects</div>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-center gap-1.5 text-zinc-400 text-sm mb-3">
            <MapPin className="h-4 w-4 text-amber-500" />
            {talent.location}
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {talent.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs border border-zinc-700"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Briefcase className="h-4 w-4 text-zinc-500" />
            {talent.experience}
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-800">
            <span className="text-xs text-zinc-500">Availability</span>
            <span
              className={`text-xs px-2.5 py-1 rounded-full border ${
                talent.availability === "Full-time"
                  ? "bg-green-500/10 text-green-400 border-green-500/20"
                  : "bg-amber-500/10 text-amber-400 border-amber-500/20"
              }`}
            >
              {talent.availability}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TalentDiscovery() {
  const [deck, setDeck] = useState(talents);
  const [swipedRight, setSwipedRight] = useState<(typeof talents)[0][]>([]);
  const [lastAction, setLastAction] = useState<"like" | "pass" | null>(null);
  const [showShortlisted, setShowShortlisted] = useState(false);

  const handleSwipe = (dir: "left" | "right") => {
    if (deck.length === 0) return;
    const current = deck[0];
    if (dir === "right") {
      setSwipedRight((prev) => [current, ...prev]);
      setLastAction("like");
    } else {
      setLastAction("pass");
    }
    setDeck((prev) => prev.slice(1));
    setTimeout(() => setLastAction(null), 800);
  };

  const handleUndo = () => {
    if (swipedRight.length > 0) {
      const last = swipedRight[0];
      setSwipedRight((prev) => prev.slice(1));
      setDeck((prev) => [last, ...prev]);
    }
  };

  const reset = () => {
    setDeck(talents);
    setSwipedRight([]);
    setLastAction(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 lg:ml-64">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl mb-1">Discover Talent</h1>
            <p className="text-zinc-400 text-sm">
              Drag cards or use buttons to shortlist
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowShortlisted(!showShortlisted)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors border ${
                showShortlisted
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700"
              }`}
            >
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Shortlisted</span>
              {swipedRight.length > 0 && (
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    showShortlisted
                      ? "bg-zinc-900/30 text-zinc-900"
                      : "bg-amber-500 text-zinc-900"
                  }`}
                >
                  {swipedRight.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Shortlisted Panel */}
        <AnimatePresence>
          {showShortlisted && swipedRight.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <h3 className="text-sm text-zinc-400 mb-3">
                  Shortlisted Talent ({swipedRight.length})
                </h3>
                <div className="flex flex-wrap gap-3">
                  {swipedRight.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center gap-2 bg-zinc-800 rounded-lg px-3 py-2 border border-zinc-700"
                    >
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 text-xs">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm text-zinc-200">{t.name}</p>
                        <p className="text-xs text-zinc-500">{t.role}</p>
                      </div>
                      <Check className="h-4 w-4 text-green-500 ml-1" />
                    </div>
                  ))}
                </div>
                <button className="mt-3 w-full px-4 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-900 rounded-lg text-sm transition-colors">
                  Send Audition Invitations ({swipedRight.length})
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
              animate={{
                width: `${((talents.length - deck.length) / talents.length) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className="text-xs text-zinc-500 whitespace-nowrap">
            {talents.length - deck.length} / {talents.length} reviewed
          </span>
        </div>

        {/* Card Stack */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="flex-1 flex flex-col items-center">
            {/* Stack Area */}
            <div className="relative w-full max-w-sm h-[520px] sm:h-[560px] flex items-center justify-center mx-auto">
              <AnimatePresence>
                {deck.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-4">
                      <Heart className="h-10 w-10 text-zinc-600" />
                    </div>
                    <h3 className="text-xl text-zinc-300 mb-2">All caught up!</h3>
                    <p className="text-zinc-500 text-sm mb-4">
                      You've reviewed all {talents.length} profiles
                    </p>
                    <p className="text-amber-500 text-sm mb-6">
                      {swipedRight.length} talent{swipedRight.length !== 1 ? "s" : ""} shortlisted
                    </p>
                    <button
                      onClick={reset}
                      className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-900 rounded-lg text-sm transition-colors"
                    >
                      Start Over
                    </button>
                  </motion.div>
                ) : (
                  deck
                    .slice(0, 3)
                    .reverse()
                    .map((talent, i) => {
                      const stackIndex = Math.min(2, deck.length - 1) - i;
                      const isTop = stackIndex === 0;
                      return (
                        <TalentCard
                          key={talent.id}
                          talent={talent}
                          onSwipe={handleSwipe}
                          isTop={isTop}
                          stackOffset={stackIndex}
                        />
                      );
                    })
                )}
              </AnimatePresence>

              {/* Action feedback */}
              <AnimatePresence>
                {lastAction && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1.2 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
                  >
                    <div
                      className={`w-20 h-20 rounded-full flex items-center justify-center ${
                        lastAction === "like"
                          ? "bg-green-500/20 border-2 border-green-500"
                          : "bg-red-500/20 border-2 border-red-500"
                      }`}
                    >
                      {lastAction === "like" ? (
                        <Heart className="h-10 w-10 text-green-500 fill-green-500" />
                      ) : (
                        <X className="h-10 w-10 text-red-500" />
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            {deck.length > 0 && (
              <div className="flex items-center gap-4 mt-4">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSwipe("left")}
                  className="w-14 h-14 flex items-center justify-center bg-zinc-800 hover:bg-red-500/20 rounded-full transition-colors border border-zinc-700 hover:border-red-500/50"
                >
                  <X className="h-7 w-7 text-red-500" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleUndo}
                  disabled={swipedRight.length === 0 && deck.length === talents.length}
                  className="w-10 h-10 flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 rounded-full transition-colors border border-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-5 w-5 text-zinc-400" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSwipe("right")}
                  className="w-14 h-14 flex items-center justify-center bg-amber-500 hover:bg-amber-600 rounded-full transition-colors shadow-lg shadow-amber-500/20"
                >
                  <Heart className="h-7 w-7 text-zinc-900" />
                </motion.button>
              </div>
            )}

            {/* Swipe hint */}
            {deck.length > 0 && (
              <div className="flex items-center gap-2 mt-4 text-xs text-zinc-600">
                <Info className="h-3.5 w-3.5" />
                Drag card left to pass · right to shortlist
              </div>
            )}
          </div>

          {/* Desktop Quick Filter */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4">
              <h3 className="text-sm text-zinc-400 mb-4">Filter by Role</h3>
              <div className="space-y-2">
                {["All", "Actor", "Actress", "Dancer", "Cameraman", "Editor"].map(
                  (role) => (
                    <button
                      key={role}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        role === "All"
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                          : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                      }`}
                    >
                      {role}
                    </button>
                  )
                )}
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-800">
                <h3 className="text-sm text-zinc-400 mb-3">Availability</h3>
                <div className="space-y-2">
                  {["Full-time", "Part-time", "Flexible"].map((a) => (
                    <label key={a} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="rounded border-zinc-600 accent-amber-500"
                      />
                      <span className="text-sm text-zinc-400">{a}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
