import { useState } from "react";
import {
  MapPin,
  Calendar,
  Languages,
  Briefcase,
  Star,
  Youtube,
  Edit,
  IndianRupee,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  Share2,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";

const profile = {
  name: "Ravi Teja",
  age: 23,
  location: "Banjara Hills, Hyderabad",
  image:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY2MzI2MXww&ixlib=rb-4.1.0&q=80&w=1080",
  skills: ["Acting", "Dance", "Dialogue Delivery", "Stunts", "Horse Riding"],
  experience: "3 short films",
  languages: ["Telugu", "Hindi", "English"],
  availability: "Weekends and evenings",
  portfolio: "youtube.com/raviteja-showreel",
  bio: "Passionate actor with experience in Telugu short films. Trained in classical and contemporary dance. Strong dialogue delivery and emotional range. Alumnus of Hyderabad Film Institute.",
  stats: {
    projects: 3,
    rating: 4.8,
    reviews: 12,
    earnings: 23500,
  },
  recentWork: [
    { title: "Voices of Hyderabad", role: "Lead", year: "2025", type: "Short Film", payment: 12000, status: "Completed" },
    { title: "Street Dreams", role: "Supporting", year: "2025", type: "Short Film", payment: 8000, status: "Completed" },
    { title: "Fresh Milk Commercial", role: "Actor", year: "2025", type: "Commercial", payment: 5000, status: "Completed" },
    { title: "Midnight Express", role: "Cameo", year: "2024", type: "Short Film", payment: 3500, status: "Completed" },
  ],
  applications: [
    { project: "Village Life", role: "Village Boy", status: "Audition Scheduled", date: "10 July 2026" },
    { project: "City Lights", role: "Supporting Character", status: "Applied", date: "Applied Today" },
    { project: "Dil Se MV", role: "Lead Dancer", status: "Shortlisted", date: "15 July 2026" },
  ],
};

const tabs = ["Overview", "Work", "Applications", "Payments"];

export function ActorProfile() {
  const [activeTab, setActiveTab] = useState("Overview");

  const getApplicationStatusColor = (status: string) => {
    switch (status) {
      case "Audition Scheduled":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Shortlisted":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "Applied":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-zinc-500/20 text-zinc-400 border-zinc-500/30";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 lg:ml-64">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

        {/* Profile Hero */}
        <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 mb-6">
          {/* Banner */}
          <div className="relative h-44 sm:h-56 bg-gradient-to-br from-amber-500/30 via-zinc-900 to-zinc-900">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent" />
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="bg-zinc-800/80 backdrop-blur-sm hover:bg-zinc-700 text-zinc-100 p-2 rounded-lg transition-colors">
                <Share2 className="h-4 w-4" />
              </button>
              <button className="bg-zinc-800/80 backdrop-blur-sm hover:bg-zinc-700 text-zinc-100 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                <Edit className="h-4 w-4" />
                <span className="hidden sm:inline text-sm">Edit Profile</span>
              </button>
            </div>
          </div>

          <div className="relative px-5 sm:px-6 pb-6">
            <div className="flex flex-col sm:flex-row gap-5 -mt-14 sm:-mt-16">
              <div className="relative flex-shrink-0">
                <ImageWithFallback
                  src={profile.image}
                  alt={profile.name}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-zinc-900"
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-zinc-900" />
              </div>

              <div className="flex-1 sm:pt-16">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-2xl sm:text-3xl">{profile.name}</h1>
                      <CheckCircle className="h-5 w-5 text-amber-500 flex-shrink-0" />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
                      <span>Actor · {profile.age} years</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {profile.location}
                      </div>
                    </div>
                  </div>
                  {/* Stats */}
                  <div className="flex gap-5">
                    <div className="text-center">
                      <div className="text-xl text-amber-500">{profile.stats.projects}</div>
                      <div className="text-xs text-zinc-500">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center gap-0.5 text-xl text-amber-500">
                        <Star className="h-4 w-4 fill-amber-500" />
                        {profile.stats.rating}
                      </div>
                      <div className="text-xs text-zinc-500">{profile.stats.reviews} Reviews</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center gap-0.5 text-xl text-amber-500">
                        <IndianRupee className="h-4 w-4" />
                        {(profile.stats.earnings / 1000).toFixed(1)}k
                      </div>
                      <div className="text-xs text-zinc-500">Earned</div>
                    </div>
                  </div>
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed">{profile.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-zinc-900 rounded-xl p-1 border border-zinc-800 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg text-sm transition-all relative ${
                activeTab === tab
                  ? "text-zinc-900"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-bg"
                  className="absolute inset-0 bg-amber-500 rounded-lg"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {/* OVERVIEW TAB */}
            {activeTab === "Overview" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Skills */}
                  <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                    <h3 className="flex items-center gap-2 mb-4">
                      <Star className="h-5 w-5 text-amber-500" />
                      Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-zinc-800 text-zinc-200 rounded-full text-sm border border-zinc-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                    <h3 className="flex items-center gap-2 mb-4">
                      <Languages className="h-5 w-5 text-amber-500" />
                      Languages
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.languages.map((lang, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-zinc-800 text-zinc-200 rounded-full text-sm border border-zinc-700"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                    <h3 className="flex items-center gap-2 mb-4">
                      <Briefcase className="h-5 w-5 text-amber-500" />
                      Experience
                    </h3>
                    <p className="text-zinc-300">{profile.experience}</p>
                  </div>

                  {/* Availability */}
                  <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                    <h3 className="flex items-center gap-2 mb-4">
                      <Calendar className="h-5 w-5 text-amber-500" />
                      Availability
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                      <p className="text-zinc-300">{profile.availability}</p>
                    </div>
                  </div>
                </div>

                {/* Portfolio */}
                <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                  <h3 className="flex items-center gap-2 mb-4">
                    <Youtube className="h-5 w-5 text-red-500" />
                    Portfolio / Showreel
                  </h3>
                  <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
                    <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                      <Youtube className="h-5 w-5 text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-zinc-200 truncate">Acting Showreel 2025</p>
                      <a
                        href={`https://${profile.portfolio}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-amber-500 hover:text-amber-400 transition-colors truncate block"
                      >
                        {profile.portfolio}
                      </a>
                    </div>
                    <button className="text-xs px-3 py-1.5 bg-zinc-700 hover:bg-zinc-600 rounded-lg transition-colors text-zinc-200">
                      View
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* WORK TAB */}
            {activeTab === "Work" && (
              <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
                <div className="p-5 border-b border-zinc-800">
                  <h3 className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-amber-500" />
                    Recent Work ({profile.recentWork.length} projects)
                  </h3>
                </div>
                <div className="divide-y divide-zinc-800">
                  {profile.recentWork.map((work, idx) => (
                    <div key={idx} className="flex items-center justify-between p-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center flex-shrink-0 border border-zinc-700">
                          <span className="text-xs text-zinc-400">{work.year.slice(-2)}</span>
                        </div>
                        <div>
                          <p className="text-zinc-200 text-sm">{work.title}</p>
                          <p className="text-xs text-zinc-500">
                            {work.role} · {work.type}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="flex items-center gap-0.5 text-sm text-amber-500">
                            <IndianRupee className="h-3.5 w-3.5" />
                            {work.payment.toLocaleString("en-IN")}
                          </div>
                          <p className="text-xs text-zinc-500">Payment</p>
                        </div>
                        <span className="text-xs px-2.5 py-1 bg-green-500/10 text-green-400 rounded-full border border-green-500/20">
                          {work.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* APPLICATIONS TAB */}
            {activeTab === "Applications" && (
              <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
                <div className="p-5 border-b border-zinc-800">
                  <h3 className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-amber-500" />
                    Active Applications ({profile.applications.length})
                  </h3>
                </div>
                <div className="divide-y divide-zinc-800">
                  {profile.applications.map((app, idx) => (
                    <div key={idx} className="flex items-center justify-between p-5">
                      <div>
                        <p className="text-zinc-200 text-sm">{app.project}</p>
                        <p className="text-xs text-zinc-500">
                          Role: {app.role} · {app.date}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-3 py-1 rounded-full border ${getApplicationStatusColor(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PAYMENTS TAB */}
            {activeTab === "Payments" && (
              <div className="space-y-4">
                {/* Summary */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 text-center">
                    <div className="flex items-center justify-center gap-1 text-xl text-amber-500 mb-1">
                      <IndianRupee className="h-5 w-5" />
                      23,500
                    </div>
                    <p className="text-xs text-zinc-500">Total Earned</p>
                  </div>
                  <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 text-center">
                    <div className="flex items-center justify-center gap-1 text-xl text-green-400 mb-1">
                      <IndianRupee className="h-5 w-5" />
                      5,000
                    </div>
                    <p className="text-xs text-zinc-500">Pending</p>
                  </div>
                  <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 text-center">
                    <div className="flex items-center justify-center gap-1 text-xl text-zinc-300 mb-1">
                      <TrendingUp className="h-5 w-5 text-green-400" />
                      +28%
                    </div>
                    <p className="text-xs text-zinc-500">vs Last Month</p>
                  </div>
                </div>

                {/* Transaction History */}
                <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
                  <div className="p-5 border-b border-zinc-800">
                    <h3>Payment History</h3>
                  </div>
                  <div className="divide-y divide-zinc-800">
                    {[
                      { project: "Fresh Milk Commercial", amount: 5000, date: "12 June 2025", status: "Received" },
                      { project: "Street Dreams", amount: 8000, date: "3 May 2025", status: "Received" },
                      { project: "Voices of Hyderabad", amount: 12000, date: "20 March 2025", status: "Received" },
                      { project: "Midnight Express", amount: 3500, date: "5 Dec 2024", status: "Received" },
                      { project: "Village Life (Advance)", amount: 3000, date: "Pending · Jul 2026", status: "Pending" },
                    ].map((tx, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between px-5 py-4"
                      >
                        <div>
                          <p className="text-sm text-zinc-200">{tx.project}</p>
                          <p className="text-xs text-zinc-500">{tx.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex items-center gap-0.5 text-sm ${
                              tx.status === "Pending" ? "text-amber-400" : "text-green-400"
                            }`}
                          >
                            <IndianRupee className="h-3.5 w-3.5" />
                            {tx.amount.toLocaleString("en-IN")}
                          </div>
                          <span
                            className={`text-xs px-2.5 py-1 rounded-full border ${
                              tx.status === "Pending"
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                : "bg-green-500/10 text-green-400 border-green-500/20"
                            }`}
                          >
                            {tx.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
