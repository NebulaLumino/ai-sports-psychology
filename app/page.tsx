"use client";
import { useState } from "react";

export default function SportsPsychologyPage() {
  const [sport, setSport] = useState("");
  const [mentalChallenge, setMentalChallenge] = useState("");
  const [competitionLevel, setCompetitionLevel] = useState("");
  const [anxietyLevel, setAnxietyLevel] = useState("");
  const [visualizationExp, setVisualizationExp] = useState("");
  const [teamVsIndividual, setTeamVsIndividual] = useState("");
  const [previousTraining, setPreviousTraining] = useState("");
  const [competitionFrequency, setCompetitionFrequency] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sport, mentalChallenge, competitionLevel, anxietyLevel, visualizationExp, teamVsIndividual, previousTraining, competitionFrequency }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(330, 80%, 60%)" }}>
            AI Sports Psychology & Mental Skills Training Plan Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Build a personalized mental skills training plan with visualization scripts, arousal regulation strategies, pre-performance routines, and team cohesion exercises.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Sport *</label>
              <input type="text" required value={sport} onChange={(e) => setSport(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="e.g. Golf, swimming, basketball, gymnastics..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Competition Level</label>
              <select value={competitionLevel} onChange={(e) => setCompetitionLevel(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors">
                <option value="">Select level...</option>
                <option>Recreational / amateur</option>
                <option>Collegiate / university</option>
                <option>Semi-professional</option>
                <option>Professional / elite</option>
                <option>Olympic / world championship level</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Primary Mental Challenge</label>
            <input type="text" value={mentalChallenge} onChange={(e) => setMentalChallenge(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-colors"
              placeholder="e.g. Performance anxiety, lack of focus, choking under pressure, pre-competition nerves..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Performance Anxiety Level</label>
              <select value={anxietyLevel} onChange={(e) => setAnxietyLevel(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors">
                <option value="">Assess anxiety...</option>
                <option>Very low (rarely anxious)</option>
                <option>Low (manageable, occasional nerves)</option>
                <option>Moderate (sometimes affects performance)</option>
                <option>High (frequently interferes with performance)</option>
                <option>Very high (debilitating, causes withdrawal)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Visualization Experience</label>
              <select value={visualizationExp} onChange={(e) => setVisualizationExp(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors">
                <option value="">Select experience...</option>
                <option>Never tried visualization</option>
                <option>Tried once or twice without structure</option>
                <option>Occasional informal use</option>
                <option>Regular structured visualization practice</option>
                <option>Advanced (uses daily mental rehearsal)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Team vs Individual Sport</label>
              <select value={teamVsIndividual} onChange={(e) => setTeamVsIndividual(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors">
                <option value="">Select type...</option>
                <option>Individual sport</option>
                <option>Team sport</option>
                <option>Both (multi-sport athlete)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Competition Frequency</label>
              <select value={competitionFrequency} onChange={(e) => setCompetitionFrequency(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition-colors">
                <option value="">Select frequency...</option>
                <option>Weekly competitions</option>
                <option>Bi-weekly competitions</option>
                <option>Monthly tournaments/events</option>
                <option>Seasonal (few major competitions)</option>
                <option>Occasional / event-based</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Previous Mental Training</label>
            <input type="text" value={previousTraining} onChange={(e) => setPreviousTraining(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-colors"
              placeholder="e.g. Worked with sport psychologist, meditation practice, no formal training..." />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(330, 80%, 55%)" }}>
            {loading ? "Generating Mental Skills Plan..." : "Generate Mental Skills Training Plan"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Your Mental Skills Training Plan</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Mental skills plans complement but do not replace professional sport psychology support. Seek a licensed sport psychologist for clinical concerns.
        </p>
      </div>
    </div>
  );
}
