"use client";

import { devices } from "@/lib/mock-data";

function DeviceCard({ device, i }: { device: typeof devices[0]; i: number }) {
  const online = device.status === "online";
  return (
    <div className={`oy-card p-5 animate-fade-up stagger-${i + 1}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold ${
            device.deviceType === "ubs1"
              ? "bg-[#4B8BF5]/10 text-[#4B8BF5]"
              : device.deviceType === "mobile"
              ? "bg-[#8B5CF6]/10 text-[#8B5CF6]"
              : "bg-[#D4A853]/10 text-[#D4A853]"
          }`}>
            {device.deviceType === "ubs1" ? "U1" : device.deviceType === "mobile" ? "M" : "F"}
          </div>
          <div>
            <div className="text-[14px] font-semibold">{device.name}</div>
            <div className="text-[11px] text-[#3a3d47] font-mono">{device.id}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${online ? "bg-[#34D399]" : "bg-[#3a3d47]"}`}
               style={online ? { animation: 'pulse-soft 2s ease-in-out infinite' } : {}} />
          <span className={`text-[11px] font-medium ${online ? "text-[#34D399]" : "text-[#3a3d47]"}`}>
            {online ? "Online" : "Offline"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 py-3 border-t border-b border-[#1a1c22]">
        <div>
          <div className="label-upper mb-1" style={{ fontSize: '10px' }}>Total</div>
          <div className="text-[15px] font-bold stat-blue">{device.totalPearls.toLocaleString()}</div>
        </div>
        <div>
          <div className="label-upper mb-1" style={{ fontSize: '10px' }}>Today</div>
          <div className="text-[15px] font-bold">{device.todayPearls > 0 ? `+${device.todayPearls}` : "—"}</div>
        </div>
        <div>
          <div className="label-upper mb-1" style={{ fontSize: '10px' }}>Frames</div>
          <div className="text-[15px] font-bold">{device.framesCapured.toLocaleString()}</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        {device.multiplier > 1 ? (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#4B8BF5]/10 text-[#4B8BF5] font-semibold uppercase tracking-wider">
            {device.multiplier}x Multiplier
          </span>
        ) : <span />}
        <div className="text-[10px] text-[#2a2d37] font-mono">
          {new Date(device.lastHeartbeat).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}

export default function DevicesPage() {
  const online = devices.filter((d) => d.status === "online").length;
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between animate-fade-up">
        <div>
          <div className="label-upper mb-2">Node Management</div>
          <h1 className="text-[28px] font-bold tracking-[-0.02em]">
            <span className="stat-blue">{online}</span> of {devices.length} nodes active
          </h1>
        </div>
        <button className="px-4 py-2 rounded-lg bg-[#4B8BF5] text-white text-[13px] font-semibold hover:bg-[#3A6FD8] transition-all shadow-[0_2px_12px_rgba(75,139,245,0.2)]">
          + Add Node
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {devices.map((d, i) => (
          <DeviceCard key={d.id} device={d} i={i} />
        ))}
      </div>
    </div>
  );
}
