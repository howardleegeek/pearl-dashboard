"use client";

import { pearlsOverview, chartData, earningsHistory } from "@/lib/mock-data";

function sourceLabel(source: string) {
  switch (source) {
    case "heartbeat": return "Heartbeat";
    case "vision_event": return "Vision Event";
    case "referral": return "Referral";
    case "purchase_bonus": return "Purchase";
    default: return source;
  }
}

function SourceIcon({ source }: { source: string }) {
  const iconMap: Record<string, string> = {
    heartbeat: "M3.75 12h4.5l1.5-6 3 12 1.5-6h6",
    vision_event: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z",
    referral: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z",
    purchase_bonus: "M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z",
  };
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={iconMap[source] || iconMap.heartbeat} />
    </svg>
  );
}

export default function DashboardPage() {
  const max = Math.max(...chartData.map((d) => d.pearls));
  const weekTotal = chartData.reduce((s, d) => s + d.pearls, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-up">
        <div className="label-upper mb-2">Pearl Dashboard</div>
        <h1 className="text-[28px] font-bold tracking-[-0.02em]">
          Welcome back, <span className="text-gradient">Citizen #47</span>
        </h1>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-4 gap-3">
        <div className="oy-card p-5 glow-border animate-fade-up stagger-1">
          <div className="label-upper mb-2">Total Pearls</div>
          <div className="text-[32px] font-bold stat-blue tracking-[-0.02em] leading-none">
            {pearlsOverview.balance.toLocaleString()}
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#34D399]" style={{ animation: 'pulse-soft 2s ease-in-out infinite' }} />
            <span className="text-[11px] text-[#34D399] font-medium">+{pearlsOverview.todayEarned} today</span>
          </div>
        </div>

        <div className="oy-card p-5 animate-fade-up stagger-2">
          <div className="label-upper mb-2">This Week</div>
          <div className="text-[26px] font-bold tracking-[-0.02em] leading-none">+{pearlsOverview.weekEarned}</div>
          <div className="mt-2 text-[11px] text-[#3a3d47]">pearls earned</div>
        </div>

        <div className="oy-card p-5 animate-fade-up stagger-3">
          <div className="label-upper mb-2">Active Nodes</div>
          <div className="text-[26px] font-bold tracking-[-0.02em] leading-none">
            <span className="stat-blue">{pearlsOverview.devicesOnline}</span>
            <span className="text-[#2a2d37] text-lg"> / {pearlsOverview.devicesTotal}</span>
          </div>
          <div className="mt-2 text-[11px] text-[#3a3d47]">devices online</div>
        </div>

        <div className="oy-card p-5 animate-fade-up stagger-4">
          <div className="label-upper mb-2">Global Rank</div>
          <div className="text-[26px] font-bold tracking-[-0.02em] leading-none">#{pearlsOverview.rank}</div>
          <div className="mt-2">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4A853]/10 text-[#D4A853] font-semibold uppercase tracking-wider">
              {pearlsOverview.citizenTier}
            </span>
          </div>
        </div>
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-5 gap-3">
        {/* Chart */}
        <div className="col-span-3 oy-card p-5 animate-fade-up stagger-3">
          <div className="flex items-center justify-between mb-5">
            <div className="label-upper">Weekly Earnings</div>
            <div className="text-[12px] text-[#3a3d47]">
              Total: <span className="text-[#8a8d97] font-semibold">{weekTotal.toLocaleString()}</span>
            </div>
          </div>
          <div className="flex items-end gap-2 h-[160px]">
            {chartData.map((d) => {
              const height = (d.pearls / max) * 100;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group cursor-default">
                  <div className="text-[10px] text-[#2a2d37] group-hover:text-[#5a5d67] transition-colors font-mono">
                    {d.pearls}
                  </div>
                  <div className="w-full relative rounded-md overflow-hidden" style={{ height: `${height}%` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4B8BF5]/25 to-transparent group-hover:from-[#4B8BF5]/40 transition-all duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#4B8BF5] group-hover:h-[3px] group-hover:shadow-[0_0_10px_rgba(75,139,245,0.6)] transition-all duration-300" />
                  </div>
                  <div className="text-[10px] text-[#2a2d37] font-medium">{d.day}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity */}
        <div className="col-span-2 oy-card p-5 animate-fade-up stagger-4">
          <div className="label-upper mb-4">Recent Activity</div>
          <div className="space-y-3">
            {earningsHistory.slice(0, 7).map((e, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-[#4B8BF5]/8 flex items-center justify-center text-[#4B8BF5]/70 group-hover:text-[#4B8BF5] transition-colors">
                    <SourceIcon source={e.source} />
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-[#8a8d97] group-hover:text-[#c0c0c0] transition-colors">{sourceLabel(e.source)}</div>
                    <div className="text-[10px] text-[#2a2d37] font-mono">{e.device}</div>
                  </div>
                </div>
                <div className="text-[12px] font-semibold stat-blue">+{e.pearls}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary bar */}
      <div className="oy-card px-5 py-3.5 flex items-center justify-between animate-fade-up stagger-5">
        <div className="flex items-center gap-8">
          <div>
            <div className="label-upper mb-0.5" style={{ fontSize: '10px' }}>Month Total</div>
            <span className="text-[16px] font-bold stat-blue">{pearlsOverview.monthEarned.toLocaleString()}</span>
          </div>
          <div className="w-px h-7 bg-[#1a1c22]" />
          <div>
            <div className="label-upper mb-0.5" style={{ fontSize: '10px' }}>Daily Avg</div>
            <span className="text-[16px] font-bold">{Math.round(pearlsOverview.monthEarned / 30)}</span>
          </div>
          <div className="w-px h-7 bg-[#1a1c22]" />
          <div>
            <div className="label-upper mb-0.5" style={{ fontSize: '10px' }}>Best Day</div>
            <span className="text-[16px] font-bold">{Math.max(...chartData.map(d => d.pearls))}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
