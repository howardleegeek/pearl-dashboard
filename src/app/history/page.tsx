"use client";

import { earningsHistory } from "@/lib/mock-data";

function sourceLabel(source: string) {
  switch (source) {
    case "heartbeat": return "Heartbeat Reward";
    case "vision_event": return "Vision Event";
    case "referral": return "Referral Bonus";
    case "purchase_bonus": return "Purchase Bonus";
    default: return source;
  }
}

function SourceIcon({ source }: { source: string }) {
  const iconMap: Record<string, string> = {
    heartbeat: "M3.75 12h4.5l1.5-6 3 12 1.5-6h6",
    vision_event: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z",
    referral: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772",
    purchase_bonus: "M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z",
  };
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={iconMap[source] || iconMap.heartbeat} />
    </svg>
  );
}

export default function HistoryPage() {
  const grouped = earningsHistory.reduce((acc, e) => {
    if (!acc[e.date]) acc[e.date] = [];
    acc[e.date].push(e);
    return acc;
  }, {} as Record<string, typeof earningsHistory>);

  return (
    <div className="space-y-6">
      <div className="animate-fade-up">
        <div className="label-upper mb-2">Activity Log</div>
        <h1 className="text-[28px] font-bold tracking-[-0.02em]">Earning History</h1>
      </div>

      <div className="space-y-4">
        {Object.entries(grouped).map(([date, entries], gi) => {
          const dayTotal = entries.reduce((s, e) => s + e.pearls, 0);
          return (
            <div key={date} className={`animate-fade-up stagger-${Math.min(gi + 1, 5)}`}>
              <div className="flex items-center justify-between mb-2 px-1">
                <div className="text-[12px] font-medium text-[#5a5d67]">{date}</div>
                <div className="text-[12px] font-semibold stat-blue">+{dayTotal.toLocaleString()}</div>
              </div>
              <div className="oy-card divide-y divide-[#12141a]">
                {entries.map((e, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-[#ffffff03] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-md bg-[#4B8BF5]/8 flex items-center justify-center text-[#4B8BF5]/60">
                        <SourceIcon source={e.source} />
                      </div>
                      <div>
                        <div className="text-[13px] font-medium text-[#8a8d97]">{sourceLabel(e.source)}</div>
                        <div className="text-[10px] text-[#2a2d37] font-mono">{e.device}</div>
                      </div>
                    </div>
                    <div className="text-[13px] font-semibold stat-blue">+{e.pearls}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
