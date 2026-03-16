import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import {
  Film,
  Home,
  Search,
  Briefcase,
  MessageCircle,
  User,
  Bell,
  ChevronDown,
  Clapperboard,
  IndianRupee,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const isDirectorView =
    location.pathname === "/discover" || location.pathname === "/applications";

  const actorNav = [
    { path: "/feed", icon: Home, label: "Feed" },
    { path: "/profile", icon: User, label: "Profile" },
    { path: "/messages", icon: MessageCircle, label: "Messages" },
  ];

  const directorNav = [
    { path: "/discover", icon: Search, label: "Discover" },
    { path: "/applications", icon: Briefcase, label: "Applications" },
    { path: "/messages", icon: MessageCircle, label: "Messages" },
  ];

  const navigation = isDirectorView ? directorNav : actorNav;

  const notifications = [
    {
      id: 1,
      type: "shortlist",
      text: "You've been shortlisted for 'Village Life'",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      type: "message",
      text: "Ramesh Varma sent you an audition invitation",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      type: "payment",
      text: "Payment of ₹5,000 released for 'Fresh Milk' shoot",
      time: "Yesterday",
      unread: false,
    },
    {
      id: 4,
      type: "casting",
      text: "New casting call matches your profile in Banjara Hills",
      time: "2 days ago",
      unread: false,
    },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="bg-zinc-900/95 backdrop-blur-sm border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => navigate(isDirectorView ? "/discover" : "/feed")}
              className="flex items-center gap-2 group"
            >
              <div className="relative">
                <Film className="h-8 w-8 text-amber-500 group-hover:text-amber-400 transition-colors" />
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-zinc-900 group-hover:bg-amber-400 transition-colors" />
              </div>
              <div>
                <span className="text-xl text-zinc-100">ShortList</span>
                <div className="text-xs text-amber-500/70 -mt-1 tracking-wider hidden sm:block">
                  Hyderabad Film Network
                </div>
              </div>
            </button>

            {/* Mode Toggle + Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Mode Switch */}
              <div className="flex bg-zinc-800 rounded-lg p-1 border border-zinc-700">
                <button
                  onClick={() => navigate("/feed")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-all ${
                    !isDirectorView
                      ? "bg-amber-500 text-zinc-900"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Actor</span>
                </button>
                <button
                  onClick={() => navigate("/discover")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-all ${
                    isDirectorView
                      ? "bg-amber-500 text-zinc-900"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Clapperboard className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Director</span>
                </button>
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative w-10 h-10 flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors border border-zinc-700"
                >
                  <Bell className="h-5 w-5 text-zinc-300" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-zinc-900 text-xs rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-12 w-80 bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
                        <h3 className="text-sm text-zinc-200">Notifications</h3>
                        <span className="text-xs text-amber-500">{unreadCount} new</span>
                      </div>
                      <div className="divide-y divide-zinc-800 max-h-72 overflow-y-auto">
                        {notifications.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => setShowNotifications(false)}
                            className={`w-full text-left px-4 py-3 hover:bg-zinc-800/50 transition-colors flex gap-3 items-start ${
                              n.unread ? "bg-amber-500/5" : ""
                            }`}
                          >
                            <div
                              className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                                n.unread ? "bg-amber-500" : "bg-zinc-600"
                              }`}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs text-zinc-200 leading-relaxed">{n.text}</p>
                              <p className="text-xs text-zinc-500 mt-0.5">{n.time}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                      <div className="p-3 border-t border-zinc-800">
                        <button
                          onClick={() => setShowNotifications(false)}
                          className="w-full text-xs text-amber-500 hover:text-amber-400 transition-colors text-center"
                        >
                          Mark all as read
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Avatar */}
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-zinc-900 text-sm border-2 border-zinc-700 cursor-pointer hover:border-amber-500 transition-colors">
                RT
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20 lg:pb-0" onClick={() => showNotifications && setShowNotifications(false)}>
        <Outlet />
      </main>

      {/* Bottom Navigation - Mobile/Tablet */}
      <nav className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur-sm border-t border-zinc-800 lg:hidden z-40">
        <div className="flex items-center justify-around h-16">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1 px-6 py-2 transition-colors relative ${
                  isActive ? "text-amber-500" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-indicator"
                    className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-0.5 bg-amber-500 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Sidebar Navigation - Desktop */}
      <nav className="hidden lg:flex flex-col fixed left-0 top-16 bottom-0 w-64 bg-zinc-900 border-r border-zinc-800 z-40">
        {/* User Card */}
        <div className="p-4 border-b border-zinc-800">
          <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-zinc-900 text-sm flex-shrink-0">
              RT
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-zinc-200 truncate">
                {isDirectorView ? "Ramesh Varma" : "Ravi Teja"}
              </p>
              <p className="text-xs text-zinc-500 truncate">
                {isDirectorView ? "Director · RK Films" : "Actor · Banjara Hills"}
              </p>
            </div>
            <ChevronDown className="h-4 w-4 text-zinc-500 flex-shrink-0" />
          </div>
        </div>

        {/* Nav Items */}
        <div className="flex-1 p-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-amber-500 text-zinc-900"
                    : "text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
                {item.label === "Messages" && (
                  <span className="ml-auto text-xs bg-zinc-700 text-zinc-300 px-2 py-0.5 rounded-full">
                    1
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Credits */}
        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center justify-between text-xs text-zinc-600 mb-3">
            <span>Active Balance</span>
            <div className="flex items-center gap-1 text-amber-500">
              <IndianRupee className="h-3 w-3" />
              <span>23,500</span>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full w-3/5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full" />
            </div>
          </div>
          <p className="text-xs text-zinc-600 mt-1">3 of 5 projects complete</p>
        </div>
      </nav>
    </div>
  );
}
