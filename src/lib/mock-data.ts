// Mock data for Pearl Dashboard — will be replaced with Republic API calls

export const pearlsOverview = {
  balance: 12847,
  todayEarned: 156,
  weekEarned: 892,
  monthEarned: 3421,
  rank: 47,
  citizenTier: "Pioneer",
  devicesOnline: 3,
  devicesTotal: 4,
};

export const earningsHistory = [
  { date: "2026-03-02", pearls: 156, source: "heartbeat", device: "UBS1-Howard" },
  { date: "2026-03-02", pearls: 42, source: "vision_event", device: "UBS1-Howard" },
  { date: "2026-03-02", pearls: 12, source: "heartbeat", device: "iPhone-Node" },
  { date: "2026-03-01", pearls: 189, source: "heartbeat", device: "UBS1-Howard" },
  { date: "2026-03-01", pearls: 67, source: "vision_event", device: "UBS1-Howard" },
  { date: "2026-03-01", pearls: 34, source: "heartbeat", device: "iPhone-Node" },
  { date: "2026-03-01", pearls: 500, source: "referral", device: "system" },
  { date: "2026-02-28", pearls: 201, source: "heartbeat", device: "UBS1-Howard" },
  { date: "2026-02-28", pearls: 88, source: "vision_event", device: "UBS1-Howard" },
  { date: "2026-02-28", pearls: 45, source: "heartbeat", device: "Webcam-Office" },
  { date: "2026-02-27", pearls: 178, source: "heartbeat", device: "UBS1-Howard" },
  { date: "2026-02-27", pearls: 52, source: "vision_event", device: "UBS1-Howard" },
  { date: "2026-02-26", pearls: 195, source: "heartbeat", device: "UBS1-Howard" },
  { date: "2026-02-26", pearls: 1000, source: "purchase_bonus", device: "system" },
];

export const chartData = [
  { day: "Mon", pearls: 245 },
  { day: "Tue", pearls: 312 },
  { day: "Wed", pearls: 189 },
  { day: "Thu", pearls: 367 },
  { day: "Fri", pearls: 290 },
  { day: "Sat", pearls: 198 },
  { day: "Sun", pearls: 210 },
];

export const devices = [
  {
    id: "node_a1b2c3",
    name: "UBS1-Howard",
    deviceType: "ubs1",
    status: "online",
    lastHeartbeat: "2026-03-02T14:32:00Z",
    totalPearls: 8420,
    todayPearls: 198,
    framesCapured: 1247,
    multiplier: 1.5,
  },
  {
    id: "node_d4e5f6",
    name: "iPhone-Node",
    deviceType: "mobile",
    status: "online",
    lastHeartbeat: "2026-03-02T14:28:00Z",
    totalPearls: 2340,
    todayPearls: 46,
    framesCapured: 412,
    multiplier: 1.0,
  },
  {
    id: "node_g7h8i9",
    name: "Webcam-Office",
    deviceType: "fixed",
    status: "online",
    lastHeartbeat: "2026-03-02T14:30:00Z",
    totalPearls: 1890,
    todayPearls: 0,
    framesCapured: 890,
    multiplier: 1.0,
  },
  {
    id: "node_j0k1l2",
    name: "Old-Android",
    deviceType: "mobile",
    status: "offline",
    lastHeartbeat: "2026-02-28T09:12:00Z",
    totalPearls: 197,
    todayPearls: 0,
    framesCapured: 54,
    multiplier: 1.0,
  },
];

export const leaderboard = Array.from({ length: 20 }, (_, i) => ({
  rank: i + 1,
  name: i === 0 ? "whale.ton" : i === 2 ? "howard.ton" : `citizen_${1000 + i}`,
  pearls: Math.floor(50000 - i * 2100 + Math.random() * 500),
  devices: Math.floor(Math.random() * 5) + 1,
  tier: i < 3 ? "Founder" : i < 10 ? "Pioneer" : "Citizen",
  isYou: i === 2,
}));

export const walletAssets = {
  tonBalance: 142.58,
  tonUsd: 1283.22,
  pearlsBalance: 12847,
  nfts: [
    { name: "UBS1 Phone NFT", collection: "Oyster Phones", image: "/nft-phone.png" },
    { name: "Republic Passport #2847", collection: "Republic SBT", image: "/nft-passport.png" },
    { name: "Pioneer Badge", collection: "Republic Badges", image: "/nft-badge.png" },
  ],
  transactions: [
    { type: "receive", amount: "+156 Pearls", from: "DePIN Rewards", time: "2 hours ago", hash: "tx_abc123" },
    { type: "receive", amount: "+500 Pearls", from: "Referral Bonus", time: "1 day ago", hash: "tx_def456" },
    { type: "receive", amount: "+2.5 TON", from: "0x1234...5678", time: "2 days ago", hash: "tx_ghi789" },
    { type: "send", amount: "-0.1 TON", from: "Gas Fee", time: "3 days ago", hash: "tx_jkl012" },
    { type: "receive", amount: "+1000 Pearls", from: "Phone Purchase", time: "5 days ago", hash: "tx_mno345" },
  ],
};

export const identityInfo = {
  userId: "rep_2847",
  citizenTier: "Pioneer",
  passportMinted: true,
  joinDate: "2025-11-15",
  linkedIdentities: [
    { provider: "ton", name: "UQBx...kF9w", status: "connected", primary: true },
    { provider: "telegram", name: "@howardli", status: "connected", primary: false },
    { provider: "twitter", name: "@howardleegeek", status: "connected", primary: false },
    { provider: "solana", name: "7xKX...9mPn", status: "not_connected", primary: false },
  ],
};
