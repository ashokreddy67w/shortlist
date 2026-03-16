import { useState } from "react";
import {
  MapPin,
  IndianRupee,
  Calendar,
  Clock,
  Users,
  Filter,
  Bookmark,
  BookmarkCheck,
  Search,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const castingCalls = [
  {
    id: 1,
    project: 'Telugu Short Film "Village Life"',
    role: "Village Boy",
    type: "Short Film",
    ageRange: "18–25",
    gender: "Male",
    location: "Film Nagar, Hyderabad",
    payment: 10000,
    shootDate: "15 July 2026",
    auditionDate: "10 July 2026",
    director: "Ramesh Varma",
    production: "RK Films",
    description:
      "Looking for a talented young actor to play the lead role of a village boy in our upcoming Telugu short film. Must be comfortable with Telugu dialogue and outdoor shoot conditions.",
    requirements: [
      "Telugu fluency",
      "Previous acting experience",
      "Comfortable with outdoor shoots",
    ],
    applicants: 23,
    postedTime: "2 hours ago",
    urgent: true,
    tags: ["Acting", "Telugu"],
  },
  {
    id: 2,
    project: 'Ad Shoot "Fresh Milk"',
    role: "College Student",
    type: "Commercial",
    ageRange: "20–24",
    gender: "Any",
    location: "Jubilee Hills, Hyderabad",
    payment: 5000,
    shootDate: "22 July 2026",
    auditionDate: "18 July 2026",
    director: "Priya Sharma",
    production: "Sunshine Productions",
    description:
      "Casting energetic college students for a fresh milk commercial. Quick 1-day shoot with a professional team. Indoor air-conditioned studio in Jubilee Hills.",
    requirements: ["Fresh look", "Energetic personality", "Available for full day"],
    applicants: 45,
    postedTime: "5 hours ago",
    urgent: false,
    tags: ["Commercial", "Modelling"],
  },
  {
    id: 3,
    project: 'Web Series "City Lights"',
    role: "Supporting Character",
    type: "Web Series",
    ageRange: "22–28",
    gender: "Any",
    location: "Gachibowli, Hyderabad",
    payment: 15000,
    shootDate: "1 August 2026",
    auditionDate: "20 July 2026",
    director: "Vikram Kumar",
    production: "Digital Dreams",
    description:
      "Multi-episode web series set in Hyderabad's tech-city backdrop. Looking for talented actors for supporting roles with strong screen presence.",
    requirements: [
      "Hindi & Telugu fluency",
      "Available for multiple shoots",
      "Previous web series experience preferred",
    ],
    applicants: 67,
    postedTime: "1 day ago",
    urgent: false,
    tags: ["Acting", "Web Series"],
  },
  {
    id: 4,
    project: 'Music Video "Dil Se"',
    role: "Lead Dancer",
    type: "Music Video",
    ageRange: "18–26",
    gender: "Any",
    location: "Madhapur, Hyderabad",
    payment: 8000,
    shootDate: "25 July 2026",
    auditionDate: "15 July 2026",
    director: "Arjun Nair",
    production: "Melody Music",
    description:
      "Romantic music video featuring contemporary dance sequences. Locations include Film City rooftop and Hussain Sagar lakeside. Professional dancers preferred.",
    requirements: [
      "Contemporary dance skills",
      "Expressive movements",
      "Comfortable with romantic scenes",
    ],
    applicants: 34,
    postedTime: "2 days ago",
    urgent: false,
    tags: ["Dance", "Music Video"],
  },
  {
    id: 5,
    project: 'Feature Film "Hyderabad Blues 2"',
    role: "Side Character – Cop",
    type: "Feature Film",
    ageRange: "28–40",
    gender: "Male",
    location: "Annapurna Studios, Hyderabad",
    payment: 45000,
    shootDate: "10 August 2026",
    auditionDate: "25 July 2026",
    director: "Kiran Abbavaram",
    production: "Annapurna Pictures",
    description:
      "Big-budget Telugu feature film set in Hyderabad. Looking for experienced actors for a supporting cop character with 5 scenes across 3 episodes.",
    requirements: ["Experienced actor", "Strong screen presence", "Telugu proficiency"],
    applicants: 89,
    postedTime: "3 days ago",
    urgent: false,
    tags: ["Acting", "Telugu", "Feature Film"],
  },
];

const filterTypes = ["All", "Short Film", "Commercial", "Web Series", "Music Video", "Feature Film"];

export function CastingFeed() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [appliedIds, setAppliedIds] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleApply = (id: number) => {
    setAppliedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const filtered = castingCalls.filter((c) => {
    const matchType = activeFilter === "All" || c.type === activeFilter;
    const matchSearch =
      searchQuery === "" ||
      c.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Short Film":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Commercial":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Web Series":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "Music Video":
        return "bg-pink-500/20 text-pink-400 border-pink-500/30";
      case "Feature Film":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      default:
        return "bg-zinc-500/20 text-zinc-400 border-zinc-500/30";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 lg:ml-64">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl sm:text-3xl">Casting Calls</h1>
                <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded-full text-xs border border-amber-500/20">
                  <Sparkles className="h-3 w-3" />
                  {filtered.length} new
                </div>
              </div>
              <p className="text-zinc-400 text-sm">Hyderabad film industry · Updated just now</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role, project, or location..."
              className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {filterTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveFilter(type)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm transition-all border ${
                  activeFilter === type
                    ? "bg-amber-500 text-zinc-900 border-amber-500"
                    : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Casting Cards */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((call, index) => (
              <motion.div
                key={call.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className={`bg-zinc-900 rounded-xl border transition-all ${
                  appliedIds.includes(call.id)
                    ? "border-amber-500/30"
                    : "border-zinc-800 hover:border-zinc-700"
                }`}
              >
                <div className="p-4 sm:p-6">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span
                          className={`px-2 py-0.5 text-xs rounded-full border ${getTypeColor(
                            call.type
                          )}`}
                        >
                          {call.type}
                        </span>
                        {call.urgent && (
                          <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full border border-red-500/30">
                            Urgent
                          </span>
                        )}
                        <span className="text-xs text-zinc-500">{call.postedTime}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl mb-1">{call.project}</h3>
                      <p className="text-zinc-400 text-sm">
                        by {call.director} · {call.production}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-xl sm:text-2xl text-amber-500 mb-0.5">
                          <IndianRupee className="h-5 w-5" />
                          {call.payment.toLocaleString("en-IN")}
                        </div>
                        <p className="text-xs text-zinc-500">Payment</p>
                      </div>
                      <button
                        onClick={() => toggleSave(call.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          savedIds.includes(call.id)
                            ? "bg-amber-500/20 text-amber-500"
                            : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {savedIds.includes(call.id) ? (
                          <BookmarkCheck className="h-5 w-5" />
                        ) : (
                          <Bookmark className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Role Details Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-zinc-800/40 rounded-lg border border-zinc-800">
                    <div>
                      <p className="text-xs text-zinc-500 mb-1">Role</p>
                      <p className="text-sm text-zinc-200">{call.role}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 mb-1">Age</p>
                      <p className="text-sm text-zinc-200">{call.ageRange}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 mb-1">Gender</p>
                      <p className="text-sm text-zinc-200">{call.gender}</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-sm text-zinc-400 mb-3">
                    <MapPin className="h-4 w-4 text-amber-500" />
                    {call.location}
                  </div>

                  {/* Description */}
                  <p className="text-zinc-300 text-sm mb-3 leading-relaxed">{call.description}</p>

                  {/* Requirements */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {call.requirements.map((req, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded text-xs border border-zinc-700"
                      >
                        {req}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-zinc-800">
                    <div className="flex flex-wrap gap-3 text-xs text-zinc-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                        Audition: {call.auditionDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-zinc-500" />
                        Shoot: {call.shootDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-zinc-500" />
                        {call.applicants} applied
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleApply(call.id)}
                      disabled={appliedIds.includes(call.id)}
                      className={`px-6 py-2 rounded-lg text-sm transition-all ${
                        appliedIds.includes(call.id)
                          ? "bg-green-500/20 text-green-400 border border-green-500/30 cursor-not-allowed"
                          : "bg-amber-500 hover:bg-amber-600 text-zinc-900"
                      }`}
                    >
                      {appliedIds.includes(call.id) ? "✓ Applied" : "Apply Now"}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-zinc-600" />
            </div>
            <p className="text-zinc-400">No casting calls match your search</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveFilter("All");
              }}
              className="mt-3 text-amber-500 text-sm hover:text-amber-400 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Load More */}
        {filtered.length > 0 && (
          <div className="text-center mt-8">
            <button className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors border border-zinc-700">
              Load More Opportunities
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
