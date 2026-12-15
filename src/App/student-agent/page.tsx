import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function StudentAgent() {
  const [indexNumber, setIndexNumber] = useState<string>("BZ-2026-0001");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "agent"; content: string }>>([]);
  const [isEncrypted, setIsEncrypted] = useState(false);

  // Simulate ID verification
  useEffect(() => {
    // In production, this would verify the index number with the backend
    const verifyIndex = (idx: string) => {
      const validFormat = /^BZ-\d{4}-\d{4}$/.test(idx);
      if (validFormat) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    };
    verifyIndex(indexNumber);
  }, [indexNumber]);

  const sendMessage = (message: string) => {
    if (!isAuthenticated) {
      setChatHistory((prev) => [...prev, { role: "user", content: "Please verify your index number first" }]);
      return;
    }

    // Simulate AI agent response with guardrails
    const response = generateAgentResponse(message);
    setChatHistory((prev) => [...prev, { role: "user", content: message }, { role: "agent", content: response }]);
  };

  const generateAgentResponse = (message: string): string => {
    // Nemotron system guardrails: LMS/User-data only
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("grade") || lowerMessage.includes("score") || lowerMessage.includes("mark")) {
      return `Based on your index number ${indexNumber}, I can help you check your recent quiz scores and performance analytics from the LMS. Would you like me to look up your recent assessment results?`;
    }

    if (lowerMessage.includes("lesson") || lowerMessage.includes("video") || lowerMessage.includes("study")) {
      return `I can help you access video lessons and study materials from the LMS. Your index number ${indexNumber} gives you access to the recorded lessons by Chandana Jayasinghe Sir. What specific topic are you studying?`;
    }

    if (lowerMessage.includes("personal") || lowerMessage.includes("profile") || lowerMessage.includes("data")) {
      return `Your personal data is protected and only accessible via your index number ${indexNumber}. I can help you view your profile information, attendance records, and performance metrics from the LMS system. What would you like to know?`;
    }

    if (lowerMessage.includes("telegram") || lowerMessage.includes("bot")) {
      return `Telegram bot integration is available for your index number ${indexNumber}. Would you like to set up Telegram notifications for your academic updates and performance reports?`;
    }

    if (lowerMessage.includes("help")) {
      return `I'm your Bio Zone AI Agent, isolated to your index number ${indexNumber}. I can help you with:\n• LMS quiz scores and performance analytics\n• Video lesson access and study materials\n• Profile and attendance information\n• Telegram bot setup for updates\n• Study resource recommendations\n\nHow can I assist you today?`;
    }

    return `I'm your Bio Zone AI Agent, isolated to your index number ${indexNumber}. I can help you with LMS-related questions, video lessons, and academic performance data. Please ask me about your scores, lessons, or profile information.`;
  };

  return (
    <main className="flex min-h-full bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Index Verification */}
        <div className="glass-card p-8 mb-8 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mx-auto text-white text-3xl font-bold mb-4">
            BZ
          </div>
          <h2 className="text-2xl font-bold tracking-tighter text-foreground">Student AI Agent</h2>
          <p className="text-muted/80 mb-4">Powered by Nemotron on NVIDIA NIM</p>
          <p className="text-sm text-muted">
            Index Number: <span className="font-medium">{indexNumber}</span>
          </p>
        </div>

        {/* Authentication Status */}
        {isAuthenticated && (
          <div className="glass-card p-6 mb-8">
            <h3 className="text-lg font-medium text-foreground mb-2">Session Active</h3>
            <p className="text-muted/80">
              Your identity has been verified. You can now ask LMS-related questions.
            </p>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="liquid-glass py-2 px-4 rounded-lg text-sm text-muted hover:text-foreground transition-colors"
            >
              Sign Out
            </button>
          </div>
        )}

        {/* Chat Interface */}
        {!isAuthenticated && (
          <div className="glass-card p-6 mb-8">
            <h3 className="text-lg font-medium text-foreground mb-4">Verify Your Index</h3>
            <p className="text-muted/80 mb-4">
              Please enter your Bio Zone Index Number to activate your AI Agent.
            </p>
            <input
              value={indexNumber}
              onChange={(e) => setIndexNumber(e.target.value)}
              className="liquid-glass p-3 rounded-lg placeholder-font-medium focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
              placeholder="BZ-2026-XXXX"
              required
            />
            <button
              onClick={() => {
                // Re-verify index number
                const validFormat = /^BZ-\d{4}-\d{4}$/.test(indexNumber);
                if (validFormat) {
                  setIsAuthenticated(true);
                } else {
                  alert("Please enter a valid index number in the format BZ-2026-XXXX");
                }
              }}
              className="liquid-glass py-2 px-4 rounded-lg bg-accent-emerald text-white font-medium hover:bg-accent-emerald/80 transition-colors mt-4"
            >
              Verify Index
            </button>
          </div>
        )}

        {/* Chat History */}
        <div className="h-[400px] overflow-y-auto space-y-3 p-4">
          {chatHistory.map((msg, idx) => (
            <div
              key={idx}
              className={cn(
                "p-3 rounded-lg",
                msg.role === "user"
                  ? "bg-accent-emerald/10 text-accent-emerald"
                  : "bg-gray-100 text-gray-700"
              )}
            >
              <div className="flex space-x-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full",
                    msg.role === "user" ? "bg-accent-emerald" : "bg-gray-200",
                  )}
                >
                  {msg.role === "user" ? "U" : "A"}
                </div>
                <div>
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* New Message Input */}
        <div className="p-4 border-t border-border/60">
          <div className="flex">
            <input
              value={indexNumber}
              onChange={(e) => setIndexNumber(e.target.value)}
              className="liquid-glass flex-1 p-3 rounded-l-lg placeholder-font-medium focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
              placeholder="BZ-2026-XXXX"
              disabled={isAuthenticated}
              required
            />
            <button
              onClick={() => sendMessage(document.getElementById("user-input")?.value || "")}
              disabled={!isAuthenticated}
              className="liquid-glass py-3 px-4 bg-accent-emerald text-white font-medium hover:bg-accent-emerald/80 transition-colors rounded-r-lg"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}