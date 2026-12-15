import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function Onboarding() {
  const [step, setStep] = useState(1); // 1: Language, 2: Profile, 3: ID Card, 4: Consent
  const [language, setLanguage] = useState<"en" | "si">("en");
  const [profile, setProfile] = useState<{
    fullName: string;
    school: string;
    age: number;
    grade: string;
    parentPhone: string;
  }>({
    fullName: "",
    school: "",
    age: 0,
    grade: "Grade 6",
    parentPhone: "",
  });
  const [indexNumber, setIndexNumber] = useState<string>("");

  // Simulate index number generation
  useEffect(() => {
    // In real implementation, this would come from Supabase after onboarding
    setIndexNumber(`BZ-2026-${Math.floor(1000 + Math.random() * 8999)}`);
  }, []);

  const handleNext = () => {
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  return (
    <main className="flex min-h-full bg-background text-foreground">
      <div className="max-w-xl mx-auto px-4 py-12">
        {/* Step indicator */}
        <div className="flex justify-center mb-8">
          {[1, 2, 3, 4].map((num) => (
            <div
              key={num}
              className={cn(
                "w-10 h-10 rounded-full border-2 border-border/60 flex items-center justify-center text-sm",
                step >= num ? "bg-accent-emerald text-white" : "text-muted",
              )}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="space-y-6">
          {/* Step 1: Language Gate */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-6">
                Select Language
              </h2>
              <p className="text-muted/80 text-sm mb-8">
                Choose your preferred language for the Bio Zone LMS
              </p>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setLanguage("en")}
                  className={cn(
                    "liquid-glass",
                    "p-6 text-center",
                    language === "en" ? "border-2 border-accent-emerald" : "",
                    "hover:border-accent-emerald/30 transition-colors",
                  )}
                  aria-label="Select English">
                  <div>EN</div>
                  <p className="text-sm mt-2">English</p>
                </button>
                <button
                  onClick={() => setLanguage("si")}
                  className={cn(
                    "liquid-glass",
                    "p-6 text-center",
                    language === "si" ? "border-2 border-accent-emerald" : "",
                    "hover:border-accent-emerald/30 transition-colors",
                  )}
                  aria-label="Select Sinhala">
                  <div>සිං</div>
                  <p className="text-sm mt-2">Sinhala</p>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Student Profile */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-6">
                Student Academic Profile
              </h2>
              <p className="text-muted/80 text-sm mb-8">
                Please fill in your academic details
              </p>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    value={profile.fullName}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    className="liquid-glass p-3 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                    placeholder="e.g., Chandana Perera"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    School
                  </label>
                  <input
                    value={profile.school}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, school: e.target.value }))
                    }
                    className="liquid-glass p-3 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                    placeholder="e.g., Kurunegala"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      value={profile.age}
                      onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
                      className="liquid-glass p-3 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                      min="6"
                      max="18"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Grade
                    </label>
                    <select
                      value={profile.grade}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, grade: e.target.value }))
                      }
                      className="liquid-glass p-3 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                    >
                      <option value="Grade 6">Grade 6</option>
                      <option value="Grade 7">Grade 7</option>
                      <option value="Grade 8">Grade 8</option>
                      <option value="Grade 9">Grade 9</option>
                      <option value="Grade 10">Grade 10</option>
                      <option value="Grade 11">Grade 11</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Parent Contact Number
                  </label>
                  <input
                    value={profile.parentPhone}
                    onChange={(e) =>
                      setProfile((prev) => ({ ...prev, parentPhone: e.target.value }))
                    }
                    className="liquid-glass p-3 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                    placeholder="+94-71-1234567"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex-1 liquid-glass py-3 rounded-lg text-muted hover:text-foreground transition-colors"
                    disabled={step <= 1}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 liquid-glass py-3 rounded-lg bg-accent-emerald text-white font-medium hover:bg-accent-emerald/transition-colors"
                  >
                    Next
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 3: Virtual ID Card */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-6">
                Virtual Liquid Glass Student ID Card
              </h2>
              <p className="text-muted/80 text-sm mb-8">
                Your personalized ID card featuring the Liquid Glass design system
              </p>

              <div className="glass-card p-8 max-w-md">
                <div className="relative">
                  {/* Crest/Emblem */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mx-auto mb-6">
                    <div className="text-white font-bold text-2xl">BZ</div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground text-center mb-2">
                    {profile.fullName || "Student Name"}
                  </h3>
                  <p className="text-muted/80 text-sm text-center">
                    Index Number: {indexNumber}
                  </p>
                  <p className="text-muted/80 text-sm text-center">
                    Grade: {profile.grade || "Grade 6"}
                  </p>
                  <p className="text-muted/80 text-sm text-center">
                    School: {profile.school || "Kurunegala"}
                  </p>
                </div>

                <div className="flex justify-center mb-4">
                  <button
                    onClick={() => alert("ID Card PNG download initiated")}
                    className="liquid-glass py-3 px-6 rounded-full text-sm font-medium hover:bg-accent-emerald/20 transition-colors"
                  >
                    Download ID as PNG
                  </button>
                </div>

                <div className="flex justify-center mb-4">
                  <button
                    onClick={() => alert("Welcome Guide PDF download initiated")}
                    className="liquid-glass py-3 px-6 rounded-full text-sm font-medium hover:bg-accent-emerald/20 transition-colors"
                  >
                    Download Welcome Guide (PDF)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Privacy Consent */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-6">
                Privacy Consent
              </h2>
              <p className="text-muted/80 text-sm mb-8">
                Please review and consent to the data collection and AI agent features
              </p>

              {/* Popup 1: AI Agent Opt-In */}
              <div className="glass-card p-6 mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Personal AI Agent Opt-In
                </h3>
                <p className="text-muted/80 text-sm mb-4">
                  Your personal Bio Zone AI Agent is strictly isolated to your own Index Number
                  (BZ-2026-XXXX), answers only LMS/study questions, and protects your privacy.
                </p>

                <div className="space-y-4">
                  <button
                    onClick={() => {
                      // Accept AI Agent
                      setStep(5); // Move to end/confirmation
                    }}
                    className="liquid-glass py-3 px-5 rounded-full text-sm accept-btn hover:bg-accent-emerald/20 transition-colors">
                    Accept & Enable My AI Agent
                  </button>
                  <button
                    onClick={() => setStep(5)} // Decline - skip to end
                    className="liquid-glass py-3 px-5 rounded-full text-sm decline-btn hover:bg-gray-100/20 transition-colors">
                    Decline
                  </button>
                </div>
              </div>

              {/* Popup 2: Telegram Bot Opt-In (only if Popup 1 was accepted) */}
              {/* For now, showing a simplified version */}
              <p className="text-muted/80 text-sm">
                Telegram Bot Opt-In would appear here if Popup 1 was accepted.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}