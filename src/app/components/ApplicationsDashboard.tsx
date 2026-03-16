import { useState } from "react";
import {
  Search,
  MapPin,
  Calendar,
  Mail,
  Eye,
  IndianRupee,
  TrendingUp,
  Users,
  CheckCircle,
  Filter,
  ChevronDown,
  Star,
  Clock,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";

const projectTabs = ["Village Life", "Fresh Milk", "City Lights"];

const applications = [
  {
    id: 1,
    name: "Ravi Teja",
    age: 23,
    role: "Actor",
    location: "Banjara Hills, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY2MzI2MXww&ixlib=rb-4.1.0&q=80&w=1080",
    appliedFor: "Village Boy",
    project: "Village Life",
    appliedWhen: "Today",
    status: "Applied",
    experience: "3 short films",
    rating: 4.8,
    email: "ravi.teja@email.com",
    phone: "+91 98765 43210",
    skills: ["Acting", "Dance", "Telugu Dialogue"],
    notes: "",
  },
  {
    id: 2,
    name: "Rahul Verma",
    age: 24,
    role: "Actor",
    location: "Secunderabad, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpb3J0cmFpdCUyMGluZGlhbiUyMG1hbnxlbnwxfHx8fDE3NzM2NjMyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    appliedFor: "Village Boy",
    project: "Village Life",
    appliedWhen: "Yesterday",
    status: "Shortlisted",
    experience: "5 short films, 2 commercials",
    rating: 4.9,
    email: "rahul.verma@email.com",
    phone: "+91 98765 43211",
    skills: ["Acting", "Action Sequences", "Hindi Dialogue"],
    notes: "Great screen presence. Strong build for the role.",
  },
  {
    id: 3,
    name: "Anil Kumar",
    age: 22,
    role: "Actor",
    location: "Kukatpally, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM2NjMyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    appliedFor: "Village Boy",
    project: "Village Life",
    appliedWhen: "2 days ago",
    status: "Applied",
    experience: "2 short films",
    rating: 4.5,
    email: "anil.kumar@email.com",
    phone: "+91 98765 43212",
    skills: ["Acting", "Dance", "Telugu Dialogue"],
    notes: "",
  },
  {
    id: 4,
    name: "Priya Sharma",
    age: 21,
    role: "Actress",
    location: "Jubilee Hills, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY2MzI2MnwA&ixlib=rb-4.1.0&q=80&w=1080",
    appliedFor: "College Student",
    project: "Fresh Milk",
    appliedWhen: "Today",
    status: "Audition Scheduled",
    experience: "4 commercials",
    rating: 4.8,
    email: "priya.sharma@email.com",
    phone: "+91 98765 43213",
    skills: ["Acting", "Dance", "Hindi Dialogue"],
    notes: "Perfect look for the ad. Confirmed for 18 July audition.",
  },
  {
    id: 5,
    name: "Vikram Reddy",
    age: 25,
    role: "Actor",
    location: "Gachibowli, Hyderabad",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3MzY2MzI2M3wA&ixlib=rb-4.1.0&q=80&w=1080",
    appliedFor: "Supporting Character",
    project: "City Lights",
    appliedWhen: "Yesterday",
    status: "Shortlisted",
    experience: "6 short films",
    rating: 4.7,
    email: "vikram.reddy@email.com",
    phone: "+91 98765 43214",
    skills: ["Acting", "Action Sequences", "Telugu Dialogue"],
    notes: "",
  },
];

const statusOptions = ["All", "Applied", "Shortlisted", "Audition Scheduled"];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Applied":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "Shortlisted":
      return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    case "Audition Scheduled":
      return "bg-green-500/20 text-green-400 border-green-500/30";
    default:
      return "bg-zinc-500/20 text-zinc-400 border-zinc-500/30";
  }
};

export function ApplicationsDashboard() {
  const [selectedProject, setSelectedProject] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [statuses, setStatuses] = useState<Record<number, string>>(
    Object.fromEntries(applications.map((a) => [a.id, a.status]))
  );

  const updateStatus = (id: number, status: string) => {
    setStatuses((prev) => ({ ...prev, [id]: status }));
  };

  const filtered = applications.filter((a) => {
    const matchProject = selectedProject === "All" || a.project === selectedProject;
    const matchStatus = selectedStatus === "All" || statuses[a.id] === selectedStatus;
    const matchSearch =
      searchQuery === "" ||
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.appliedFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchProject && matchStatus && matchSearch;
  });

  const totalApplied = applications.length;
  const totalShortlisted = Object.values(statuses).filter((s) => s === "Shortlisted").length;
  const totalScheduled = Object.values(statuses).filter((s) => s === "Audition Scheduled").length;
  const totalPending = Object.values(statuses).filter((s) => s === "Applied").length;

  return (
    <div className="min-h-screen bg-zinc-950 lg:ml-64">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl mb-1">Applications Dashboard</h1>
          <p className="text-zinc-400 text-sm">
            Manage applicants across all your casting calls · RK Films
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {[
            { label: "Total Applications", value: 156, icon: Users, color: "text-zinc-300", bg: "bg-zinc-800/50" },
            { label: "Pending Review", value: 89, icon: Clock, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Shortlisted", value: 42, icon: Star, color: "text-amber-400", bg: "bg-amber-500/10" },
            { label: "Auditions Scheduled", value: 25, icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`rounded-xl p-4 border border-zinc-800 ${stat.bg}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <TrendingUp className="h-3.5 w-3.5 text-zinc-600" />
                </div>
                <div className={`text-2xl mb-0.5 ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-zinc-500">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Project Tabs + Filters */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4 mb-5">
          {/* Project Tabs */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
            {["All", ...projectTabs].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedProject(p)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm transition-all border ${
                  selectedProject === p
                    ? "bg-amber-500 text-zinc-900 border-amber-500"
                    : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:border-zinc-600"
                }`}
              >
                {p === "All" ? "All Projects" : `"${p}"`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search applicants..."
                className="w-full pl-10 pr-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 focus:outline-none focus:border-amber-500 text-sm"
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Statuses" : s}
                </option>
              ))}
            </select>

            {/* Sort */}
            <button className="flex items-center justify-between px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors text-sm">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Sort by: Rating
              </div>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-zinc-500 mb-4">
          Showing {filtered.length} of {applications.length} applicants
        </p>

        {/* Applications List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((applicant) => (
              <motion.div
                key={applicant.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-zinc-900 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors overflow-hidden"
              >
                <div className="p-4 sm:p-5">
                  <div className="flex flex-col lg:flex-row gap-4">
                    {/* Profile */}
                    <div className="flex gap-4 flex-1">
                      <ImageWithFallback
                        src={applicant.image}
                        alt={applicant.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div>
                            <h3 className="text-lg mb-0.5">{applicant.name}</h3>
                            <p className="text-sm text-zinc-400">
                              {applicant.role} · {applicant.age} yrs
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs border whitespace-nowrap ${getStatusColor(
                              statuses[applicant.id]
                            )}`}
                          >
                            {statuses[applicant.id]}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500 mb-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {applicant.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Applied {applicant.appliedWhen}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-amber-500" />
                            <span className="text-amber-400">{applicant.rating}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {applicant.skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded text-xs border border-zinc-700"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        {applicant.notes && (
                          <p className="mt-2 text-xs text-zinc-500 italic">
                            Note: {applicant.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col justify-between lg:w-56 gap-3 flex-shrink-0">
                      <div className="space-y-1.5">
                        <div className="text-xs text-zinc-500">
                          Applied for:{" "}
                          <span className="text-zinc-300">{applicant.appliedFor}</span>
                        </div>
                        <div className="text-xs text-zinc-500">
                          Experience:{" "}
                          <span className="text-zinc-300">{applicant.experience}</span>
                        </div>
                      </div>

                      {/* Status Updater */}
                      <select
                        value={statuses[applicant.id]}
                        onChange={(e) => updateStatus(applicant.id, e.target.value)}
                        className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 focus:outline-none focus:border-amber-500 text-xs w-full"
                      >
                        <option value="Applied">Applied</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Audition Scheduled">Audition Scheduled</option>
                        <option value="Rejected">Rejected</option>
                      </select>

                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            setExpandedId(expandedId === applicant.id ? null : applicant.id)
                          }
                          className="flex-1 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs transition-colors border border-zinc-700 flex items-center justify-center gap-1"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </button>
                        <button className="flex-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-900 rounded-lg text-xs transition-colors flex items-center justify-center gap-1">
                          <Mail className="h-3.5 w-3.5" />
                          Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {expandedId === applicant.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-zinc-800"
                    >
                      <div className="p-4 sm:p-5 bg-zinc-800/30">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-zinc-500 mb-2">Contact Details</p>
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2 text-sm text-zinc-300">
                                <Mail className="h-3.5 w-3.5 text-zinc-500" />
                                {applicant.email}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-zinc-300">
                                <span className="text-zinc-500 text-xs">📱</span>
                                {applicant.phone}
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs text-zinc-500 mb-2">Payment on Hire</p>
                            <div className="flex items-center gap-1 text-lg text-amber-400">
                              <IndianRupee className="h-4 w-4" />
                              10,000
                            </div>
                            <p className="text-xs text-zinc-500">For 'Village Boy' role</p>
                          </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-900 rounded-lg text-sm transition-colors">
                            Send Audition Invitation
                          </button>
                          <button className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-zinc-200 rounded-lg text-sm transition-colors">
                            View Full Profile
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-3">
                <Search className="h-7 w-7 text-zinc-600" />
              </div>
              <p className="text-zinc-400 text-sm">No applicants match your filters</p>
            </div>
          )}
        </div>

        {filtered.length > 0 && (
          <div className="text-center mt-8">
            <button className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors border border-zinc-700">
              Load More Applications
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
