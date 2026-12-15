import { cn } from "@/lib/utils";
import { useState } from "react";

export default function AdminDashboard() {
  const [mode, setMode] = useState<"search" | "admin">("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<{ indexNumber: string; name: string; uid: string } | null>(null);
  const [adminData, setAdminData] = useState<any[]>([]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // In production, this would search the Supabase database
    // For now, mock some data
    setAdminData([
      { indexNumber: "BZ-2026-0001", name: "Chandana Perera", uid: "uid-1" },
      { indexNumber: "BZ-2026-0002", name: "Samantha de Silva", uid: "uid-2" },
      { indexNumber: "BZ-2026-0003", name: "Tharindi Karunarathna", uid: "uid-3" },
    ].filter(s => s.indexNumber.includes(query) || s.name.includes(query)));
  };

  const handleStudentSelect = (student: { indexNumber: string; name: string; uid: string }) => {
    setSelectedStudent(student);
    setMode("admin");
  };

  return (
    <main className="flex min-h-full bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Admin Command Center */}
        <div className="glass-card p-6 mb-8">
          <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-4">
            Admin Command Center
          </h2>
          <p className="text-muted/80 mb-6">
            Manage student records and AI agent settings
          </p>

          {/* Search Mode */}
          {mode === "search" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Search by Name or Index ID
                </label>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="liquid-glass p-3 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                  placeholder="BZ-2026-XXXX or student name"
                />
              </div>

              {searchQuery.length > 0 && adminData.length > 0 && (
                <div className="glass-card p-4 rounded-xl mb-4">
                  <h3 className="font-medium text-foreground mb-2">Results</h3>
                  <ul className="text-muted/80 space-y-1">
                    {adminData.map((student) => (
                      <li key={student.indexNumber}>
                        <span className="font-medium">{student.name}</span>
                        <span className="ml-2">({student.indexNumber})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {adminData.length === 0 && searchQuery.length > 0 && (
                <p className="text-muted/60 text-sm">No students found</p>
              )}
            </div>

            {/* Admin Mode */}
            {mode === "admin" && selectedStudent && (
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4">
                  Student: {selectedStudent.name}
                  <span className="ml-2 text-sm text-muted">({selectedStudent.indexNumber})</span>
                </h3>
                <p className="text-muted/80 mb-4">
                  AI Agent Status: {"selectedStudent.indexNumber.includes("BZ-2026-") ? "Active" : "Inactive"}
                </p>
                <div className="glass-card p-6 rounded-xl">
                  <h4 className="font-medium text-foreground mb-3">Content Uploader</h4>
                  <p className="text-muted/80 mb-4">
                    Upload study materials, past papers, or announcements for this student
                  </p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Title
                      </label>
                      <input
                        className="liquid-glass p-2 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40"
                        placeholder="e.g., Midterm Exam Paper"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Category
                      </label>
                      <select className="liquid-glass p-2 rounded-lg placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent-emerald/40">
                        <option value="paper">Paper</option>
                        <option value="study_material">Study Material</option>
                        <option value="announcement">Announcement</option>
                      </select>
                    </div>
                    <button
                      onClick={() => {
                        // In production, this would upload to Supabase
                        alert("Content uploaded successfully!");
                        setMode("search");
                        setSearchQuery("");
                        setSelectedStudent(null);
                        setAdminData([]);
                      }
                      className="liquid-glass py-2 px-4 rounded-lg bg-accent-emerald text-white font-medium hover:bg-accent-emerald/80 transition-colors"
                    >
                      Upload
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setMode("search")}
                  className="mt-4 liquid-glass py-2 px-4 rounded-lg text-muted hover:text-foreground transition-colors">
                    Back to Search
                </button>
              </div>
            )}

            {/* No results */}
            {mode === "search" && !adminData.length && searchQuery.length > 0 && (
              <p className="text-muted/60 text-sm">No students found</p>
            )}
          )}
        </div>

        {/* Full-Screen Liquid Glass Gemini-Style AI Mode */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold tracking-tighter text-foreground mb-4">
            AI Mode
          </h2>
          <p className="text-muted/80 mb-6">
            Gemini-style AI mode with disambiguation selection bubbles and human-in-the-loop verification
          </p>

          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-lg font-medium text-foreground mb-4">
              AI Response Disambiguation
            </h3>
            <p className="text-muted/80 mb-6">
              The AI has identified multiple possible interpretations. Please select the most appropriate response:
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 border border-emerald-200/50">
                  <div className="text-3xl font-bold text-emerald-600">✅</div>
                  <div className="text-emerald-700">Accept student's answer</div>
                </div>
                <p className="text-emerald-700 text-sm mt-2">The student's answer is correct and requires no modification</p>
              </div>
              <div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 border border-orange-200/50">
                  <div className="text-3xl font-bold text-orange-600">⚠️</div>
                  <div className="text-orange-700">Review needed</div>
                </div>
                <p className="text-orange-700 text-sm mt-2">The AI is uncertain and requires human review</p>
              </div>
              <div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-violet-100 to-violet-200 border border-violet-200/50">
                  <div className="text-3xl font-bold text-violet-600">❓</div>
                  <div className="text-violet-700">Clarify with student</div>
                </div>
                <p className="text-violet-700 text-sm mt-2">Need more information from the student</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
              <h4 className="font-medium text-foreground mb-3">Human-in-the-Loop Verification</h4>
              <p className="text-muted/80 mb-4">
                Selected response will be verified before being sent to the student. This ensures accuracy and maintains educational quality.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => alert("Response verified and sent")}
                  className="flex-1 liquid-glass py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
                >
                  Verify & Send
                </button>
                <button
                  onClick={() => setMode("search")}
                  className="flex-1 liquid-glass py-2 rounded-lg bg-muted text-white font-medium hover:bg-muted/80 transition-colors">
                    Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}