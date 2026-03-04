"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface LeaderboardEntry {
  rank: number;
  username: string;
  rating: number;
  winRate: string;
  region: string;
}

const mockData: LeaderboardEntry[] = [
  { rank: 1, username: "CyberNinja", rating: 3240, winRate: "68%", region: "NA" },
  { rank: 2, username: "PixelQueen", rating: 3195, winRate: "65%", region: "EU" },
  { rank: 3, username: "CloudStrifer", rating: 3150, winRate: "64%", region: "AS" },
  { rank: 4, username: "SpannerBot", rating: 3110, winRate: "61%", region: "NA" },
  { rank: 5, username: "AlloyGamer", rating: 3080, winRate: "59%", region: "EU" },
  { rank: 6, username: "NeonDrifter", rating: 3045, winRate: "58%", region: "SA" },
  { rank: 7, username: "QueryMaster", rating: 3010, winRate: "57%", region: "NA" },
  { rank: 8, username: "LatencyZero", rating: 2990, winRate: "56%", region: "AS" },
  { rank: 9, username: "VectorKing", rating: 2950, winRate: "55%", region: "EU" },
  { rank: 10, username: "CacheQueen", rating: 2920, winRate: "54%", region: "NA" },
];

export default function LeaderboardPage() {
  const [data, setData] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate real-time fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 flex justify-between items-end border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="text-cyan-400 hover:text-cyan-300 text-sm mb-4 inline-block">&larr; Back to Home</Link>
            <h1 className="text-4xl font-extrabold tracking-tight">Global Leaderboard</h1>
            <p className="text-slate-400 mt-2">Real-time rankings powered by Google Cloud Databases</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-sm text-green-400 bg-green-400/10 px-3 py-1 rounded-full">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Live Sync Active
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800/50 text-slate-300 text-sm uppercase tracking-wider">
                  <th className="p-4 font-semibold border-b border-white/5">Rank</th>
                  <th className="p-4 font-semibold border-b border-white/5">Player</th>
                  <th className="p-4 font-semibold border-b border-white/5">Rating</th>
                  <th className="p-4 font-semibold border-b border-white/5">Win Rate</th>
                  <th className="p-4 font-semibold border-b border-white/5">Region</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.map((entry) => (
                  <tr key={entry.rank} className="hover:bg-white/5 transition-colors group">
                    <td className="p-4 font-mono font-bold text-slate-400 group-hover:text-cyan-400">
                      #{entry.rank}
                    </td>
                    <td className="p-4 font-medium flex items-center gap-3">
                      <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold shadow-inner">
                        {entry.username.charAt(0)}
                      </div>
                      {entry.username}
                    </td>
                    <td className="p-4 font-mono text-cyan-400 font-bold">{entry.rating}</td>
                    <td className="p-4 text-slate-300">{entry.winRate}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-slate-800 rounded text-xs font-medium text-slate-300 border border-white/10">
                        {entry.region}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
