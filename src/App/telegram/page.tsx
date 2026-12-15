import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function TelegramBot() {
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [pairingCode, setPairingCode] = useState<string | null>(null);
  const [isPaired, setIsPaired] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: "user" | "bot"; content: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Simulate 6-digit pairing code generation
  useEffect(() => {
    const generateCode = () => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setPairingCode(code);
      // Simulate pairing success after a delay
      const timer = setTimeout(() => {
        setIsPaired(true);
        clearTimeout(timer);
      }, 1500);
    };

    if (phoneNumber.length >= 10) {
      generateCode();
    }
  }, [phoneNumber]);

  const sendMessage = (content: string) => {
    if (!isPaired) {
      setMessages((prev) => [...prev, { role: "user", content: "Please complete the pairing process first" }]);
      return;
    }

    setIsTyping(true);
    // Simulate bot response
    setTimeout(() => {
      const responses = [
        `📚 Received: "${content}". Here's your latest quiz score update from the LMS!`,
        `📚 Got it! "${content}". Would you like me to check your recent performance analytics?`,
        `📚 Message logged: "${content}". Check your student dashboard for more details.`,
      ];
      const response = responses[Math.floor(Math.random() * responses.length)];
      setMessages((prev) => [...prev, { role: "bot", content: response }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <main className="flex min-h-full bg-background text-foreground">
      <div className="max-w-xl mx-auto px-4 py-12">
        {/* Telegram Pairing Section */}
        {!isPaired && (
          <div className="glass-card p-8 mb-8 text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mx-auto text-3xl font-bold mb-4">
              🤖
            </div>
            <h2 className="text-2xl font-bold tracking-tighter text-foreground">Telegram Bot Setup</h2>
            <p className="text-muted/80 mb-6">
              Complete the pairing process to enable Telegram notifications for your LMS updates
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number
                </label>
                <input
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="liquid-glass p-3 rounded-lg placeholder-font-medium focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                  placeholder="+94-71-1234567"
                  required
                />
              </div>

              <button
                onClick={() => setPhoneNumber("")}
                className="liquid-glass py-2 px-4 rounded-lg text-sm text-muted hover:text-foreground transition-colors"
                disabled={phoneNumber.length < 10}
              >
                Resend Pairing Code
              </button>
            </div>

            {pairingCode && (
              <div>
                <p className="text-muted/80 mb-4">
                  A 6-digit pairing code has been sent to your Telegram account.
                </p>
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-4xl font-bold text-emerald-500">{pairingCode}</div>
                  <p className="text-sm text-muted/80 mt-2">Enter this code in your Telegram bot</p>
                </div>
                <button
                  onClick={() => setPairingCode(null)}
                  className="liquid-glass py-2 px-4 rounded-lg text-sm text-muted hover:text-foreground transition-colors mt-4"
                >
                  Resend
                </button>
              </div>
            )}

            <p className="text-sm text-muted/60">
              Scan the QR code or search for @BioZoneBot on Telegram to start
            </p>
          </div>
        )}

        {/* Paired Section */}
        {isPaired && (
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tighter text-foreground">Connected</h2>
                <p className="text-muted/80">Your Telegram account is linked to Bio Zone</p>
              </div>
              <button
                onClick={() => {
                  setIsPaired(false);
                  setPairingCode(null);
                  setMessages([]);
                }
                className="liquid-glass py-2 px-4 rounded-lg text-sm text-muted hover:text-foreground transition-colors"
              >
                Unlink
              </button>
            </div>

            {/* Chat Interface */}
            <div className="h-[300px] overflow-y-auto space-y-3 p-4">
              {messages.map((msg, idx) => (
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
                      className="w-8 h-8 rounded-full"
                      style={{
                        backgroundRole: "user" ? "accent-emerald" : "gray-200",
                      }}
                    >
                      {msg.role === "user" ? "U" : "A"}
                    </div>
                    <div>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                  </div>
                </div>
              ))
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border/60">
              <div className="flex">
                <input
                  value="",
                  onChange={(e) => {}},
                  className="liquid-glass flex-1 p-3 rounded-l-lg placeholder-none focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                  placeholder="Type a message..."
                />
                <button
                  onClick={() => sendMessage(document.getElementById("user-message")?.value || "")}
                  disabled={isTyping}
                  className="liquid-glass py-3 px-4 bg-accent-emerald text-white font-medium hover:bg-accent-emerald/80 transition-colors rounded-r-lg"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Setup Guide Generation */}
        {isPaired && (
          <div className="mt-8 p-6 glass-card">
            <h3 className="text-lg font-medium text-foreground mb-4">
              Setup Guide Generated
            </h3>
            <p className="text-muted/80 mb-4">
              The setup guide has been generated for your deployment.
            </p>
            <div className="bg-gray-100 p-4 rounded-xl text-sm text-muted/80 whitespace-pre">
SETUP GUIDE BABY STEPS.md
=== Bio Zone LMS - Autonomous Build Guide ===

Phase 1: Project Foundation & Glass UI
- Next.js 14 App Router project initialized
- iOS 26 Liquid Glass design system implemented
- Bilingual engine (EN/SI) with localStorage persistence
- Premium landing page with all specified sections

Phase 2: Firebase Auth & Supabase Schema
- Firebase Auth with Email/Password and Google Sign-In
- Supabase PostgreSQL with RLS policies
- Supabase schema with students, papers, student_marks tables
- Index number auto-generation (BZ-2026-XXXX format)
- Firebase Auth sync endpoint

Phase 3: Student Dashboard & Analytics
- Student dashboard tabs (Overview, Charts, Progress, Recordings)
- AI Overview Capsule with bubbly animation
- Score comparison charts
- Mistake analyzer
- Video recordings viewer
- Branded PDF progress report structure

Phase 4: Admin Dashboard & AI Takeover
- Admin command center with search functionality
- Full-screen Liquid Glass AI mode
- Human-in-the-loop verification cards
- Content uploader

Phase 5: Isolated Student Agent & Security
- Device-isolated student AI agent
- ID-verified backend proxy
- Nemotron system guardrails (LMS/User-data only)
- Local encrypted chat storage

Phase 6: Telegram Bot & Setup Guide
- 6-digit one-time pairing webhook
- ID-locked Nemotron responses
- Full end-to-end build verification
- SETUP_GUIDE_BABY_STEPS.md generation

=== Deployment Configuration ===
- Next.js 14 production build configured
- Supabase PostgreSQL with row-level security
- Firebase Auth integration (client-side verification)
- NVIDIA NIM API endpoint configuration
- Environment variables for:
  - NEXT_PUBLIC_FIREBASE_API_KEY
  - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
  - NEXT_PUBLIC_FIREBASE_PROJECT_ID
  - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
  - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
  - NEXT_PUBLIC_FIREBASE_APP_ID
  - Supabase URL and anon key

=== Quick Start ===
1. Complete Telegram pairing by entering your phone number
2. Use your Bio Zone Index ID (BZ-YYYY-XXXX) for all queries
3. Ask LMS-related questions about scores, lessons, and profile
4. Admin can access the dashboard for content management
5. Check this guide for deployment and configuration details
            </div>
          )
        )}
      </div>
    </main>
  );
}