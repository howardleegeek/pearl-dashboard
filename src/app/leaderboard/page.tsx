"use client";

import { leaderboard } from "@/lib/mock-data";

function tierStyle(tier: string) {
  switch (tier) {
    case "Founder": return "text-[#D4A853]";
    case "Pioneer": return "text-[#4B8BF5]";
    default: return "text-[#5a5d67]";
  }
}

function rankDisplay(rank: number) {
  if (rank === 1) return <span className="text-[#D4A853]">1st</span>;
  if (rank === 2) return <span className="text-[#8a8d97]">2nd</span>;
  if (rank === 3) return <span className="text-[#C07B4A]">3rd</span>;
  return <span className="text-[#3a3d47] font-mono text-[12px]">#{rank}</span>;
}

export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <div className="animate-fade-up">
        <div className="label-upper mb-2">Rankings</div>
        <h1 className="text-[28px] font-bold tracking-[-0.02em]">Top Pearl Earners</h1>
      </div>

      {/* Top 3 */}
      <div className="grid grid-cols-3 gap-3">
        {[1, 0, 2].map((idx, order) => {
          const c = leaderboard[idx];
          const isFirst = idx === 0;
          return (
            <div
              key={c.rank}
              className={`oy-card p-5 text-center animate-fade-up stagger-${order + 1} ${
                c.isYou ? "glow-border" : ""
              } ${isFirst ? "pt-8 pb-6" : ""}`}
              style={order === 0 ? { order: 2 } : order === 1 ? { order: 1 } : { order: 3 }}
            >
              <div className={`font-bold mb-1 ${isFirst ? "text-[24px] text-[#D4A853]" : "text-[18px] text-[#5a5d67]"}`}>
                {rankDisplay(c.rank)}
              </div>
              <div className="text-[15px] font-semibold mt-2">{c.name}</div>
              {c.isYou && <div className="text-[10px] text-[#4B8BF5] font-semibold mt-0.5 uppercase tracking-wider">You</div>}
              <div className={`text-[11px] mt-1 ${tierStyle(c.tier)}`}>{c.tier}</div>
              <div className={`mt-3 font-bold stat-blue ${isFirst ? "text-[28px]" : "text-[22px]"}`}>
                {c.pearls.toLocaleString()}
              </div>
              <div className="text-[10px] text-[#3a3d47] mt-0.5">{c.devices} device{c.devices > 1 ? "s" : ""}</div>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="oy-card overflow-hidden animate-fade-up stagger-4">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1a1c22]">
              <th className="text-left p-4 label-upper font-medium">Rank</th>
              <th className="text-left p-4 label-upper font-medium">Citizen</th>
              <th className="text-left p-4 label-upper font-medium">Tier</th>
              <th className="text-right p-4 label-upper font-medium">Nodes</th>
              <th className="text-right p-4 label-upper font-medium">Pearls</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((c) => (
              <tr
                key={c.rank}
                className={`border-b border-[#12141a] hover:bg-[#ffffff03] transition-colors ${
                  c.isYou ? "bg-[#4B8BF5]/[0.03]" : ""
                }`}
              >
                <td className="p-4 text-[13px]">{rankDisplay(c.rank)}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium">{c.name}</span>
                    {c.isYou && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#4B8BF5]/10 text-[#4B8BF5] font-semibold uppercase tracking-wider">You</span>
                    )}
                  </div>
                </td>
                <td className={`p-4 text-[13px] ${tierStyle(c.tier)}`}>{c.tier}</td>
                <td className="p-4 text-[13px] text-right text-[#5a5d67]">{c.devices}</td>
                <td className="p-4 text-[13px] text-right font-semibold stat-blue">{c.pearls.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
