import { useState, useRef, useEffect } from "react";
import {
  Send,
  MapPin,
  Calendar,
  Clock,
  FileText,
  CheckCheck,
  ArrowLeft,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";

const conversations = [
  {
    id: 1,
    name: "Ramesh Varma",
    production: "RK Films",
    role: "Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3MzY2MzI2M3wA&ixlib=rb-4.1.0&q=80&w=1080",
    lastMessage: "Looking forward to seeing you at the audition!",
    time: "2 min ago",
    unread: false,
    online: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    production: "Sunshine Productions",
    role: "Producer",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY2MzI2MnwA&ixlib=rb-4.1.0&q=80&w=1080",
    lastMessage: "Can you send your portfolio link?",
    time: "1 hour ago",
    unread: true,
    online: false,
  },
  {
    id: 3,
    name: "Vikram Kumar",
    production: "Digital Dreams",
    role: "Director",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM2NjMyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lastMessage: "Thank you for your application",
    time: "Yesterday",
    unread: false,
    online: false,
  },
  {
    id: 4,
    name: "Ananya Reddy",
    production: "Melody Music",
    role: "Music Director",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbnxlbnwxfHx8fDE3NzM2NjMyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lastMessage: "Dance auditions are on 15 July",
    time: "2 days ago",
    unread: false,
    online: true,
  },
];

const auditionDetails = {
  location: "RK Studio, Film Nagar, Hyderabad",
  date: "12 July 2026",
  time: "3:00 PM",
  dialogue: "Anna, I will protect this village.",
  instructions: [
    "Please arrive 15 minutes early",
    "Bring a valid ID proof",
    "Wear comfortable village-style clothing",
    "Prepare the dialogue mentioned below",
  ],
};

const initialMessages = [
  {
    id: 1,
    sender: "Ramesh Varma",
    text: "Hello Ravi! We reviewed your application for the Village Boy role in 'Village Life'.",
    time: "10:28 AM",
    isOwn: false,
    read: true,
  },
  {
    id: 2,
    sender: "Ramesh Varma",
    text: "Your portfolio is impressive and you are shortlisted for audition! 🎬",
    time: "10:29 AM",
    isOwn: false,
    read: true,
  },
  {
    id: 3,
    sender: "You",
    text: "Thank you so much sir! I'm very excited about this opportunity.",
    time: "10:32 AM",
    isOwn: true,
    read: true,
  },
  {
    id: 4,
    sender: "You",
    text: "Could you please share the complete audition details?",
    time: "10:33 AM",
    isOwn: true,
    read: true,
  },
  {
    id: 5,
    sender: "Ramesh Varma",
    text: "Of course! Here are your audition details:",
    time: "10:40 AM",
    isOwn: false,
    read: true,
    isInvitation: true,
  },
  {
    id: 6,
    sender: "Ramesh Varma",
    text: "Looking forward to seeing you at the audition!",
    time: "10:45 AM",
    isOwn: false,
    read: true,
  },
];

export function MessagingScreen() {
  const [activeConvId, setActiveConvId] = useState(1);
  const [showChat, setShowChat] = useState(false);
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [confirmed, setConfirmed] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find((c) => c.id === activeConvId)!;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSelectConversation = (id: number) => {
    setActiveConvId(id);
    setShowChat(true);
  };

  const handleSend = () => {
    if (!messageInput.trim()) return;
    const newMsg = {
      id: messages.length + 1,
      sender: "You",
      text: messageInput,
      time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      isOwn: true,
      read: false,
    };
    setMessages((prev) => [...prev, newMsg]);
    setMessageInput("");

    // Simulate typing + response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply = {
        id: messages.length + 2,
        sender: activeConv.name,
        text: "Thank you! We'll be in touch. See you on 12 July 🎬",
        time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
        isOwn: false,
        read: true,
      };
      setMessages((prev) => [...prev, reply]);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleConfirm = () => {
    setConfirmed(true);
    const confirmMsg = {
      id: messages.length + 1,
      sender: "You",
      text: "I confirm my attendance for the audition on 12 July at 3:00 PM. Thank you!",
      time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      isOwn: true,
      read: false,
    };
    setMessages((prev) => [...prev, confirmMsg]);
  };

  return (
    <div className="h-[calc(100vh-4rem)] bg-zinc-950 lg:ml-64 flex overflow-hidden">
      {/* Conversations Sidebar */}
      <div
        className={`w-full lg:w-80 xl:w-96 flex-shrink-0 bg-zinc-900 border-r border-zinc-800 flex flex-col ${
          showChat ? "hidden lg:flex" : "flex"
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b border-zinc-800">
          <h2 className="text-xl mb-3">Messages</h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-8 pr-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500"
            />
            <svg
              className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => handleSelectConversation(conv.id)}
              className={`w-full flex gap-3 p-4 hover:bg-zinc-800/50 transition-colors text-left ${
                activeConvId === conv.id && showChat ? "bg-zinc-800/50" : ""
              }`}
            >
              <div className="relative flex-shrink-0">
                <ImageWithFallback
                  src={conv.image}
                  alt={conv.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {conv.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-zinc-900" />
                )}
                {conv.unread && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full border-2 border-zinc-900" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <p className={`text-sm truncate ${conv.unread ? "text-zinc-100" : "text-zinc-300"}`}>
                    {conv.name}
                  </p>
                  <span className="text-xs text-zinc-500 whitespace-nowrap ml-2 flex-shrink-0">
                    {conv.time}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mb-0.5">{conv.role} · {conv.production}</p>
                <p className={`text-xs truncate ${conv.unread ? "text-zinc-300" : "text-zinc-500"}`}>
                  {conv.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div
        className={`flex-1 flex flex-col bg-zinc-950 min-w-0 ${
          !showChat ? "hidden lg:flex" : "flex"
        }`}
      >
        {/* Chat Header */}
        <div className="bg-zinc-900 border-b border-zinc-800 p-4 flex items-center gap-3">
          <button
            onClick={() => setShowChat(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-zinc-400" />
          </button>
          <div className="relative flex-shrink-0">
            <ImageWithFallback
              src={activeConv.image}
              alt={activeConv.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            {activeConv.online && (
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-zinc-900" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-zinc-200">{activeConv.name}</p>
            <p className="text-xs text-zinc-500">
              {activeConv.role} · {activeConv.production} ·{" "}
              <span className={activeConv.online ? "text-green-400" : "text-zinc-500"}>
                {activeConv.online ? "Online" : "Offline"}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-zinc-800 transition-colors">
              <Phone className="h-4 w-4 text-zinc-400" />
            </button>
            <button className="p-2 rounded-lg hover:bg-zinc-800 transition-colors">
              <Video className="h-4 w-4 text-zinc-400" />
            </button>
            <button className="p-2 rounded-lg hover:bg-zinc-800 transition-colors">
              <MoreVertical className="h-4 w-4 text-zinc-400" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {/* Date separator */}
          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-zinc-800" />
            <span className="text-xs text-zinc-600 px-2">Today</span>
            <div className="flex-1 h-px bg-zinc-800" />
          </div>

          {messages.map((msg) => (
            <div key={msg.id}>
              {msg.isInvitation && !msg.isOwn ? (
                // Audition Invitation Card
                <div className="flex justify-start mb-3">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-sm w-full bg-zinc-900 border border-amber-500/20 rounded-2xl overflow-hidden shadow-lg"
                  >
                    <div className="bg-gradient-to-r from-amber-500/20 to-amber-600/10 p-4 border-b border-zinc-800">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-amber-500" />
                        </div>
                        <div>
                          <h3 className="text-sm text-zinc-100">Audition Invitation</h3>
                          <p className="text-xs text-amber-500">Village Life · RK Films</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-zinc-500">Location</p>
                          <p className="text-sm text-zinc-200">{auditionDetails.location}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-4 w-4 text-amber-500 mt-0.5" />
                          <div>
                            <p className="text-xs text-zinc-500">Date</p>
                            <p className="text-sm text-zinc-200">{auditionDetails.date}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="h-4 w-4 text-amber-500 mt-0.5" />
                          <div>
                            <p className="text-xs text-zinc-500">Time</p>
                            <p className="text-sm text-zinc-200">{auditionDetails.time}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <FileText className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-xs text-zinc-500 mb-1">Practice Dialogue</p>
                          <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-2.5">
                            <p className="text-sm text-amber-300 italic">"{auditionDetails.dialogue}"</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 mb-1.5">Instructions:</p>
                        <ul className="space-y-1">
                          {auditionDetails.instructions.map((inst, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-xs text-zinc-400">
                              <span className="text-amber-500 mt-0.5">•</span>
                              {inst}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {!confirmed ? (
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs transition-colors border border-zinc-700">
                            Decline
                          </button>
                          <button
                            onClick={handleConfirm}
                            className="px-3 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-900 rounded-lg text-xs transition-colors"
                          >
                            Confirm Attendance
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 py-2 text-green-400 text-xs bg-green-500/10 rounded-lg border border-green-500/20">
                          <CheckCheck className="h-4 w-4" />
                          Attendance Confirmed!
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs sm:max-w-md px-4 py-2.5 rounded-2xl ${
                      msg.isOwn
                        ? "bg-amber-500 text-zinc-900 rounded-br-sm"
                        : "bg-zinc-800 text-zinc-100 rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <div
                      className={`flex items-center gap-1 mt-1 text-xs ${
                        msg.isOwn ? "text-zinc-900/60 justify-end" : "text-zinc-500"
                      }`}
                    >
                      <span>{msg.time}</span>
                      {msg.isOwn && (
                        <CheckCheck
                          className={`h-3 w-3 ${msg.read ? "text-zinc-900/70" : "text-zinc-900/40"}`}
                        />
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex justify-start"
              >
                <div className="bg-zinc-800 px-4 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1.5 items-center h-4">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                        className="w-1.5 h-1.5 bg-zinc-400 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="bg-zinc-900 border-t border-zinc-800 p-4">
          <div className="flex items-end gap-2">
            <button className="p-2.5 text-zinc-400 hover:text-zinc-200 transition-colors flex-shrink-0">
              <Paperclip className="h-5 w-5" />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500 text-sm pr-10"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors">
                <Smile className="h-4 w-4" />
              </button>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!messageInput.trim()}
              className="p-3 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-700 disabled:text-zinc-500 text-zinc-900 rounded-xl transition-colors flex-shrink-0 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Empty state for desktop when no chat selected */}
      {!showChat && (
        <div className="hidden lg:flex flex-1 items-center justify-center bg-zinc-950">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-4">
              <Send className="h-8 w-8 text-zinc-600" />
            </div>
            <p className="text-zinc-400">Select a conversation to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
}
