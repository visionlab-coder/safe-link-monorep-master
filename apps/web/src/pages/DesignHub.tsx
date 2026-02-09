import { useNavigate } from "react-router-dom";

export default function DesignHub() {
  const navigate = useNavigate();

  const designs = [
    {
      title: "Worker Safety Feed",
      path: "/worker-feed",
      description: "Interactive safety briefing and feed for workers",
      icon: "construction"
    },
    {
      title: "Real-time Translation Chat",
      path: "/real-time-chat",
      description: "Speech-to-text chat interface with translation",
      icon: "translate"
    },
    {
      title: "Manager Chat + Macros",
      path: "/manager-chat",
      description: "Chat with safety macros and phonetic highlights",
      icon: "chat"
    },
    {
      title: "Command Center",
      path: "/command-center",
      description: "Integrated dashboard with quick safety commands",
      icon: "shield"
    },
    {
      title: "Emergency Alert",
      path: "/emergency-alert",
      description: "Critical full-screen alert system (Vertical)",
      icon: "warning"
    },
    {
      title: "Emergency Billboard (Landscape 1)",
      path: "/emergency-billboard-1",
      description: "Full-screen scrolling marquee alert (Red)",
      icon: "campaign"
    },
    {
      title: "Emergency Billboard (Landscape 2)",
      path: "/emergency-billboard-2",
      description: "Full-screen fixed alert (Red/Yellow)",
      icon: "campaign"
    },
    {
      title: "Language Selection",
      path: "/language-selection",
      description: "Language picker with flags and native names",
      icon: "language"
    },
    {
      title: "Role & Nationality Selection",
      path: "/role-selection",
      description: "Onboarding screen for role and country",
      icon: "public"
    },
    {
      title: "Manager Broadcast (Light)",
      path: "/manager-broadcast",
      description: "Admin dashboard for sending critical updates",
      icon: "podcasts"
    },
    {
      title: "Manager Broadcast (Dark)",
      path: "/manager-broadcast-dark",
      description: "Dark mode focus view for TBM broadcasts",
      icon: "dark_mode"
    },
    {
      title: "Safety Acknowledgement",
      path: "/safety-acknowledgement",
      description: "Digital signature pad for safety compliance",
      icon: "draw"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-900 text-white font-display p-8">
      <h1 className="text-4xl font-bold mb-8">Stitch Design Hub</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {designs.map((design) => (
          <button
            key={design.path}
            onClick={() => navigate(design.path)}
            className="group flex flex-col items-start p-6 rounded-xl bg-neutral-800 border border-neutral-700 hover:border-primary hover:bg-neutral-750 transition-all text-left"
          >
            <div className="w-12 h-12 rounded-lg bg-neutral-700 group-hover:bg-primary/20 flex items-center justify-center mb-4 transition-colors">
              <span className="material-symbols-outlined text-neutral-400 group-hover:text-primary text-2xl">
                {design.icon}
              </span>
            </div>
            <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
              {design.title}
            </h2>
            <p className="text-neutral-400 text-sm">
              {design.description}
            </p>
          </button>
        ))}
      </div>
      <button 
        onClick={() => navigate("/")}
        className="mt-12 text-neutral-500 hover:text-white flex items-center gap-2"
      >
        <span className="material-symbols-outlined">arrow_back</span>
        Back to System Dashboard
      </button>
    </div>
  );
}
