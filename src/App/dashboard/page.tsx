import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Dashboard() {
  const [view, setView] = useState<"overview" | "charts" | "progress" | "recordings">("overview");
  const [selectedTab, setSelectedTab] = useState("overview");

  return (
    <main className="flex min-h-full bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Dashboard Tabs */}
        <div className="flex border-b border-border/60 mb-8">
          <button
            onClick={() => setView("overview")}
            className={cn(
              "px-4 py-2 rounded-t-md text-sm font-medium transition-colors",
              selectedTab === "overview" ? "bg-accent-emerald text-white" : "text-muted hover:bg-accent-emerald/10",
            )}
          >
            Overview
          </button>
          <button
            onClick={() => setView("charts")}
            className={cn(
              "px-4 py-2 rounded-t-md text-sm font-medium transition-colors",
              selectedTab === "charts" ? "bg-accent-emerald text-white" : "text-muted hover:bg-accent-emerald/10",
            )}
          >
            Charts
          </button>
          <button
            onClick={() => setView("progress")}
            className={cn(
              "px-4 py-2 rounded-t-md text-sm font-medium transition-colors",
              selectedTab === "progress" ? "bg-accent-emerald text-white" : "text-muted hover:bg-accent-emerald/10",
            )}
          >
            Progress
          </button>
          <button
            onClick={() => setView("recordings")}
            className={cn(
              "px-4 py-2 rounded-t-md text-sm font-medium transition-colors",
              selectedTab === "recordings" ? "bg-accent-emerald text-white" : "text-muted hover:bg-accent-emerald/10",
            )}
          >
            Recordings
          </button>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-6">
          {/* Overview Section */}
          {view === "overview" && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-4">
                AI Overview Capsule
              </h2>
              <p className="text-muted/80 text-lg">
                Dynamic AI-powered learning overview with bubbly animation capsule
              </p>
              <div className="glass-card p-8 rounded-2xl">
                <div className="relative">
                  {/* Bubbly AI Capsule Animation */}
                  <div className="relative rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-8 mb-6">
                    <div className="absolute inset-0 rounded-2xl bg-white/20 blur-md opacity-80 animate-bounce"></div>
                    <div className="text-white text-3xl font-bold">AI</div>
                  </div>
                  <p className="text-center text-white/80">
                    AI Learning Companion Active
                  </p>
                </div>
                <p className="text-muted/80 text-center">
                  Your personalized AI learning companion is ready to assist with science questions
                </p>
              </div>
            </div>
          )}

          {/* Score Comparison Charts */}
          {view === "charts" && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-4">
                Score Comparison Charts
              </h2>
              <p className="text-muted/80 text-lg">
                Visual comparison of your performance against class averages
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-6 rounded-xl">
                  <h3 className="text-xl font-medium text-foreground mb-3">Your Score</h3>
                  <p className="text-3xl font-bold text-accent-emerald">87%</p>
                  <p className="text-muted/70">This session</p>
                </div>
                <div className="glass-card p-6 rounded-xl">
                  <h3 className="text-xl font-medium text-foreground mb-3">Class Average</h3>
                  <p className="text-3xl font-bold">73%</p>
                  <p className="text-muted/70">Average across all students</p>
                </div>
              </div>
            </div>
          )}

          {/* Mistake Analyzer */}
          {view === "progress" && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-4">
                Mistake Analyzer
              </h2>
              <p className="text-muted/80 text-lg">
                Analysis of common mistakes and areas for improvement
              </p>
              <div className="glass-card p-6 rounded-xl">
                <p className="text-muted/80 text-lg">
                  Based on your recent quiz performance, here are areas to focus on:
                </p>
                <ul className="list-disc list-inside text-muted/70 space-y-2">
                  <li>Quantum Mechanics concepts</li>
                  <li>Cellular respiration pathways</li>
                  <li>Chemical equation balancing</li>
                </ul>
              </div>
            </div>
          )}

          {/* Study Packs */}
          {view === "recordings" && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-4">
                Video Recordings
              </h2>
              <p className="text-muted/80 text-lg">
                Access to recorded video lessons by Chandana Jayasinghe Sir
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 rounded-xl">
                  <h4 className="font-medium text-foreground">Lesson 1: Photosynthesis</h4>
                  <p className="text-sm text-muted/80">12:34</p>
                  <button className="text-accent-emerald text-sm hover:text-accent-emerald/80">Watch</button>
                </div>
                <div className="glass-card p-4 rounded-xl">
                  <h4 className="font-medium text-foreground">Lesson 2: Atomic Structure</h4>
                  <p className="text-sm text-muted/80">14:56</p>
                  <button className="text-accent-emerald text-sm hover:text-accent-emerald/80">Watch</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}