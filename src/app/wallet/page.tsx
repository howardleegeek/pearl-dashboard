"use client";

import { walletAssets } from "@/lib/mock-data";

export default function WalletPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between animate-fade-up">
        <div>
          <div className="label-upper mb-2">Multi-Chain Wallet</div>
          <h1 className="text-[28px] font-bold tracking-[-0.02em]">Assets & Pearls</h1>
        </div>
        <button className="px-4 py-2 rounded-lg bg-[#4B8BF5] text-white text-[13px] font-semibold hover:bg-[#3A6FD8] transition-all shadow-[0_2px_12px_rgba(75,139,245,0.2)]">
          Connect TON
        </button>
      </div>

      {/* Balances */}
      <div className="grid grid-cols-3 gap-3">
        <div className="oy-card p-5 animate-fade-up stagger-1">
          <div className="label-upper mb-2">TON Balance</div>
          <div className="text-[28px] font-bold tracking-[-0.02em]">{walletAssets.tonBalance}</div>
          <div className="text-[12px] text-[#3a3d47] mt-1">${walletAssets.tonUsd.toLocaleString()}</div>
        </div>
        <div className="oy-card p-5 glow-border animate-fade-up stagger-2">
          <div className="label-upper mb-2" style={{ color: '#4B8BF5' }}>Pearls Balance</div>
          <div className="text-[28px] font-bold stat-blue tracking-[-0.02em]">{walletAssets.pearlsBalance.toLocaleString()}</div>
          <div className="text-[12px] text-[#3a3d47] mt-1">Off-chain rewards</div>
        </div>
        <div className="oy-card p-5 animate-fade-up stagger-3">
          <div className="label-upper mb-2">Collectibles</div>
          <div className="text-[28px] font-bold tracking-[-0.02em]">{walletAssets.nfts.length}</div>
          <div className="text-[12px] text-[#3a3d47] mt-1">NFTs & SBTs</div>
        </div>
      </div>

      {/* NFTs */}
      <div className="animate-fade-up stagger-4">
        <div className="label-upper mb-3">Collectibles</div>
        <div className="grid grid-cols-3 gap-3">
          {walletAssets.nfts.map((nft, i) => (
            <div key={i} className="oy-card overflow-hidden group cursor-default">
              <div className="h-36 bg-gradient-to-br from-[#4B8BF5]/10 via-[#0e1014] to-[#8B5CF6]/5 flex items-center justify-center group-hover:from-[#4B8BF5]/15 transition-all duration-500">
                <div className="text-4xl opacity-60 group-hover:opacity-90 group-hover:scale-110 transition-all duration-300">
                  {i === 0 ? "📱" : i === 1 ? "🛂" : "🏅"}
                </div>
              </div>
              <div className="p-4">
                <div className="text-[13px] font-semibold">{nft.name}</div>
                <div className="text-[11px] text-[#3a3d47] mt-0.5">{nft.collection}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="animate-fade-up stagger-5">
        <div className="label-upper mb-3">Recent Transactions</div>
        <div className="oy-card divide-y divide-[#12141a]">
          {walletAssets.transactions.map((tx, i) => (
            <div key={i} className="flex items-center justify-between p-4 hover:bg-[#ffffff03] transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-md flex items-center justify-center text-[12px] font-bold ${
                  tx.type === "receive" ? "bg-[#34D399]/10 text-[#34D399]" : "bg-[#F87171]/10 text-[#F87171]"
                }`}>
                  {tx.type === "receive" ? "+" : "−"}
                </div>
                <div>
                  <div className="text-[13px] font-medium">{tx.amount}</div>
                  <div className="text-[11px] text-[#3a3d47]">{tx.from}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-[#5a5d67]">{tx.time}</div>
                <div className="text-[10px] text-[#2a2d37] font-mono">{tx.hash}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
