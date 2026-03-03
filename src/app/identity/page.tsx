"use client";

import { identityInfo } from "@/lib/mock-data";

function providerIcon(provider: string) {
  const icons: Record<string, string> = {
    ton: "M12 2L2 7l10 15 10-15-10-5z",
    telegram: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
    twitter: "M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84",
    solana: "M4.5 12.75l15-15m0 0H8.25m11.25 0v11.25m-15 3.75l15-15",
  };
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={icons[provider] || icons.ton} />
    </svg>
  );
}

function providerLabel(provider: string) {
  const labels: Record<string, string> = { ton: "TON Wallet", telegram: "Telegram", twitter: "X (Twitter)", solana: "Solana" };
  return labels[provider] || provider;
}

export default function IdentityPage() {
  return (
    <div className="space-y-6">
      <div className="animate-fade-up">
        <div className="label-upper mb-2">Citizen Identity</div>
        <h1 className="text-[28px] font-bold tracking-[-0.02em]">Republic Passport</h1>
      </div>

      {/* Passport Card */}
      <div className="oy-card p-8 glow-border relative overflow-hidden animate-fade-up stagger-1">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#4B8BF5]/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="label-upper mb-4" style={{ color: '#4B8BF5', letterSpacing: '0.12em' }}>Republic Passport</div>
          <div className="text-[42px] font-bold tracking-[-0.03em] leading-none">
            Citizen <span className="text-gradient">#{identityInfo.userId.replace("rep_", "")}</span>
          </div>
          <div className="text-[15px] text-[#5a5d67] mt-2">{identityInfo.citizenTier} Tier</div>
          <div className="mt-6 flex items-center gap-8 text-[13px]">
            <div>
              <span className="text-[#3a3d47]">Joined</span>{" "}
              <span className="font-medium">{identityInfo.joinDate}</span>
            </div>
            <div className="w-px h-4 bg-[#1a1c22]" />
            <div>
              <span className="text-[#3a3d47]">Passport</span>{" "}
              <span className="text-[#34D399] font-medium">{identityInfo.passportMinted ? "Minted" : "Pending"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Linked Identities */}
      <div className="animate-fade-up stagger-2">
        <div className="label-upper mb-3">Linked Identities</div>
        <div className="space-y-2">
          {identityInfo.linkedIdentities.map((id, i) => (
            <div key={i} className="oy-card px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#ffffff05] flex items-center justify-center text-[#5a5d67]">
                  {providerIcon(id.provider)}
                </div>
                <div>
                  <div className="text-[13px] font-medium">{providerLabel(id.provider)}</div>
                  <div className="text-[11px] text-[#3a3d47] font-mono">{id.name}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {id.primary && (
                  <span className="text-[9px] px-2 py-0.5 rounded bg-[#4B8BF5]/10 text-[#4B8BF5] font-semibold uppercase tracking-wider">Primary</span>
                )}
                {id.status === "connected" ? (
                  <span className="text-[11px] text-[#34D399] flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" /> Connected
                  </span>
                ) : (
                  <button className="text-[11px] px-3 py-1 rounded-lg border border-[#1a1c22] text-[#5a5d67] hover:text-white hover:border-[#3a3d47] transition-all font-medium">
                    Connect
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Danger */}
      <div className="oy-card p-5 animate-fade-up stagger-3" style={{ borderColor: 'rgba(248, 113, 113, 0.15)' }}>
        <div className="text-[13px] font-semibold text-[#F87171] mb-1">Danger Zone</div>
        <p className="text-[12px] text-[#5a5d67] mb-3">Unlinking your primary wallet revokes citizenship. This cannot be undone.</p>
        <button className="text-[12px] px-3 py-1.5 rounded-lg border border-[#F87171]/20 text-[#F87171]/70 hover:text-[#F87171] hover:border-[#F87171]/40 transition-all font-medium">
          Unlink Primary Wallet
        </button>
      </div>
    </div>
  );
}
