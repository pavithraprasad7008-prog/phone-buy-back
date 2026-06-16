import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, 
  CheckCircle2, 
  TrendingUp, 
  Flame, 
  MapPin, 
  Zap, 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Trash2, 
  ShieldCheck, 
  Atom, 
  Leaf, 
  Users, 
  IndianRupee, 
  Copy, 
  Check, 
  Smartphone, 
  Laptop, 
  Tablet, 
  Tv 
} from "lucide-react";

// --- MOCK CONSTANTS FOR MODULES ---

interface ImpactStat {
  label: string;
  value: number;
  increment: number;
  unit: string;
  icon: React.ReactNode;
}

interface LiveSaleEvent {
  id: string;
  name: string;
  city: string;
  device: string;
  payout: number;
  timeAgo: string;
  status: string;
}

const LIVE_EVENTS_POOL: Omit<LiveSaleEvent, "id">[] = [
  { name: "Rahul S.", city: "Bangalore", device: "iPhone 15 Pro Max (256 GB)", payout: 95000, timeAgo: "Just now", status: "doorstep instant cash" },
  { name: "Meera K.", city: "Mumbai", device: "MacBook Air M2 (16GB RAM / 512GB SSD)", payout: 78000, timeAgo: "1 min ago", status: "UPI transferred" },
  { name: "Aditya P.", city: "Hyderabad", device: "OnePlus 11R 5G (8GB/256GB)", payout: 28000, timeAgo: "2 mins ago", status: "Bank discount applied" },
  { name: "Sneha G.", city: "Delhi-NCR", device: "Galaxy S24 Ultra (512 GB)", payout: 98000, timeAgo: "3 mins ago", status: "doorstep instant cash" },
  { name: "Vikram R.", city: "Chennai", device: "Dell XPS 13 OLED", payout: 96000, timeAgo: "4 mins ago", status: "UPI transferred" },
  { name: "Preeti M.", city: "Pune", device: "iPad Air 5th Gen (M1)", payout: 42000, timeAgo: "6 mins ago", status: "liquid cash paid" },
  { name: "John D.", city: "Kolkata", device: "Nothing Phone (2)", payout: 27000, timeAgo: "8 mins ago", status: "UPI transferred" },
  { name: "Rohan A.", city: "Ahmedabad", device: "ASUS ROG Zephyrus G14", payout: 84000, timeAgo: "10 mins ago", status: "Bank transfer" }
];

interface SmartTip {
  title: string;
  desc: string;
  bonus: string;
  steps: string[];
}

const SMART_TIPS: SmartTip[] = [
  {
    title: "Back Up and Factory Reset",
    desc: "Always ensure your valuable personal pictures, bank logs, and accounts are saved before we collect.",
    bonus: "Protects privacy",
    steps: ["Android: Settings > Google > Backup & Restore", "Apple: Settings > [Your Name] > iCloud Backup"]
  },
  {
    title: "Sign Out & Decouple Accounts",
    desc: "Unlink and turn off locks like 'Find My iPhone' or 'Google Device Protection' to complete instantaneous appraisals.",
    bonus: "Saves 15 mins on-site",
    steps: ["Logout of App Store or Play Store", "Remove registered locks, patterns, and bios profiles"]
  },
  {
    title: "Clean Up & Assemble Boxes",
    desc: "Wiping off finger grime and packing the device with its original billing, box, and charger earns you massive bonuses.",
    bonus: "Up to +₹1,500 value boost",
    steps: ["Clean dust from speaker grills and USB ports", "Gather box, invoice, and functional cables"]
  },
  {
    title: "Verify Cellular Carrier Lock Status",
    desc: "Ensure your smartphone or pad can read standard multi-carrier networks to secure maximum grade status.",
    bonus: "Ensures Like-New eligibility",
    steps: ["Verify SIM slot with alternate operator cards", "Disable company MDM locks or enterprise policies"]
  }
];

interface TrendingDevice {
  id: string;
  name: string;
  category: string;
  price: string;
  badge: "Most Popular" | "Highest Payout" | "Hot Near You" | "Rapid Price Spike";
  avatarBg: string;
  extraText: string;
}

const TRENDING_DEVICES: TrendingDevice[] = [
  { id: "tr-1", name: "iPhone 15 Pro Max", category: "Most Sold This Week", price: "₹95,000 - ₹1,20,000", badge: "Most Popular", avatarBg: "from-teal-500 to-emerald-400", extraText: "🔥 2,430 transactions this week" },
  { id: "tr-2", name: "Razer Blade 16 Gaming", category: "Highest Buyback Value", price: "₹1,75,000 - ₹2,10,000", badge: "Highest Payout", avatarBg: "from-lime-500 to-green-500", extraText: "💎 Premium valuation grade lock" },
  { id: "tr-3", name: "OnePlus 12R", category: "Trending Near You", price: "₹33,000 - ₹38,000", badge: "Hot Near You", avatarBg: "from-blue-500 to-cyan-400", extraText: "📍 Hot trending in your district" },
  { id: "tr-4", name: "MacBook Pro M3 Max 16\"", category: "Highest Buyback Value", price: "₹2,15,000 - ₹2,55,000", badge: "Highest Payout", avatarBg: "from-emerald-600 to-teal-500", extraText: "🚀 Value locking +5% this season" },
  { id: "tr-5", name: "Galaxy S24 Ultra", category: "Most Sold This Week", price: "₹88,000 - ₹1,10,000s", badge: "Rapid Price Spike", avatarBg: "from-purple-500 to-indigo-500", extraText: "📈 Search query rise 140%" }
];

interface VideoTestimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  duration: string;
  payout: string;
  avatarBg: string;
  videoThumbBg: string;
}

const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "vt-1",
    name: "Aman Deshmukh",
    role: "Freelance Creative",
    quote: "Got my 3-year old MacBook Air appraised for ₹53,000. Verified on-the-spot doorstep team, solid direct payout within 5 minutes in Pune!",
    rating: 5,
    duration: "0:45",
    payout: "₹53,000 on spot",
    avatarBg: "from-pink-500 to-rose-400",
    videoThumbBg: "bg-slate-900"
  },
  {
    id: "vt-2",
    name: "Riya Sen",
    role: "UI Engineer",
    quote: "Traded iPhone 14 Pro Max for instant cash. Handed device, verified screen, got ₹72,000 UPI directly inside 4 minutes in Bengaluru. Beautiful!",
    rating: 5,
    duration: "1:02",
    payout: "₹72,000 online check",
    avatarBg: "from-blue-600 to-teal-400",
    videoThumbBg: "bg-slate-900"
  },
  {
    id: "vt-3",
    name: "Kunal Jha",
    role: "Engineering Student",
    quote: "Sold my beaten-up Ryzen laptop. Even with visual scratch lines, got ₹34,000 direct payout. Zero complaints. Transparent valuation tool is real.",
    rating: 5,
    duration: "0:52",
    payout: "₹34,000 UPI spot",
    avatarBg: "from-amber-500 to-orange-400",
    videoThumbBg: "bg-slate-900"
  }
];

interface PromoOffer {
  id: string;
  code: string;
  title: string;
  description: string;
  valueBoost: string;
  expiry: string;
  colorTheme: string; // classes for border/bg
}

const PROMO_OFFERS: PromoOffer[] = [
  {
    id: "promo-1",
    code: "SUPERUPGRADE1500",
    title: "Premium Upgrade Bonus",
    description: "Get an additional boost on trading in any Apple device tier or flagship Galaxy during this summer.",
    valueBoost: "+₹1,500 Cash Payout",
    expiry: "Expires in 3 days",
    colorTheme: "border-teal-500/30 bg-teal-50/50 text-teal-900 hover:border-teal-400"
  },
  {
    id: "promo-2",
    code: "GREENRECYCLE500",
    title: "E-Waste Eco Incentive",
    description: "Earn extra compensation for recycling devices with functional motherboard grades. Bonus added onto final dispatch quote.",
    valueBoost: "+₹500 Green Bonus",
    expiry: "Weekly Campaign Limit",
    colorTheme: "border-emerald-500/30 bg-emerald-50/50 text-emerald-900 hover:border-emerald-400"
  },
  {
    id: "promo-3",
    code: "FIRSTSELL1000",
    title: "First-Timer Cash Booster",
    description: "Selling your first ever device with our dispatch agent network? Apply code on verification step to earn more.",
    valueBoost: "+₹1,000 Starter Payout",
    expiry: "Valid on 1st Order Only",
    colorTheme: "border-blue-500/30 bg-blue-50/55 text-blue-900 hover:border-blue-400"
  }
];

export default function SocialFeedSection() {
  // --- STATE FOR INTERACTIVE BLOCKS ---
  const [liveEvents, setLiveEvents] = useState<LiveSaleEvent[]>(() => {
    // Initial 4 events with unique IDs
    return [
      { id: "le-1", name: "Aarav N.", city: "Mumbai", device: "iPhone 15 Pro Max (256 GB)", payout: 95000, timeAgo: "15s ago", status: "doorstep instant cash" },
      { id: "le-2", name: "Ananya S.", city: "Bangalore", device: "MacBook Pro M3", payout: 135000, timeAgo: "1m ago", status: "UPI transferred" },
      { id: "le-3", name: "Sumit T.", city: "Hyderabad", device: "Galaxy S23 Ultra", payout: 68000, timeAgo: "2m ago", status: "liquid cash paid" },
      { id: "le-4", name: "Priya V.", city: "Delhi-NCR", device: "OnePlus 12", payout: 49000, timeAgo: "5m ago", status: "UPI transferred" }
    ];
  });

  const [activeTab, setActiveTab] = useState<"all" | "Most Sold This Week" | "Highest Buyback Value" | "Trending Near You">("all");
  const [tipsIndex, setTipsIndex] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState<Record<string, boolean>>({});
  const [videoSound, setVideoSound] = useState<Record<string, boolean>>({});
  const [copiedPromo, setCopiedPromo] = useState<string | null>(null);

  // --- SUSTAINABILITY LIVE COUNTERS ---
  const [kgEwaste, setKgEwaste] = useState(340450.2);
  const [co2Avoided, setCo2Avoided] = useState(14392.8);
  const [treesSaved, setTreesSaved] = useState(9594);
  const [cashDealt, setCashDealt] = useState(428984900);

  // Tick tickers
  useEffect(() => {
    const timer = setInterval(() => {
      setKgEwaste(prev => prev + Number((Math.random() * 0.04).toFixed(3)));
      setCo2Avoided(prev => prev + Number((Math.random() * 0.003).toFixed(4)));
      if (Math.random() > 0.85) setTreesSaved(prev => prev + 1);
      setCashDealt(prev => prev + Math.floor(Math.random() * 300) + 100);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  // Tick live events simulation
  useEffect(() => {
    const eventTimer = setInterval(() => {
      const idx = Math.floor(Math.random() * LIVE_EVENTS_POOL.length);
      const chosen = LIVE_EVENTS_POOL[idx];
      const newEvent: LiveSaleEvent = {
        id: `le-rnd-${Date.now()}`,
        ...chosen,
        timeAgo: "Just now"
      };

      setLiveEvents(prev => {
        // Keep up to 5 events
        const updated = [newEvent, ...prev.map(e => {
          // Age older events slightly
          if (e.timeAgo === "Just now") return { ...e, timeAgo: "1m ago" };
          if (e.timeAgo === "1s ago" || e.timeAgo.endsWith("s ago")) return { ...e, timeAgo: "2m ago" };
          if (e.timeAgo === "1m ago") return { ...e, timeAgo: "3m ago" };
          if (e.timeAgo === "2m ago") return { ...e, timeAgo: "5m ago" };
          return { ...e, timeAgo: "10m ago" };
        })];
        return updated.slice(0, 5);
      });
    }, 6000);
    return () => clearInterval(eventTimer);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedPromo(code);
    setTimeout(() => setCopiedPromo(null), 3000);
  };

  const toggleVideoPlay = (id: string) => {
    setVideoPlaying(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleVideoSound = (id: string) => {
    setVideoSound(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredTrending = activeTab === "all" 
    ? TRENDING_DEVICES 
    : TRENDING_DEVICES.filter(d => d.category === activeTab);

  return (
    <div id="social-community-feed" className="bg-slate-50 border-t border-slate-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* --- HEADER TITLE --- */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/20 text-teal-700 px-3.5 py-1.5 rounded-full text-xs font-black tracking-wider uppercase select-none">
            <Sparkles size={13} className="animate-pulse" />
            <span>Real-Time Trust & Community Feed</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Verified Proof, Absolute Transparency
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Join millions of smart consumers trading in used electronics for certified doorstep payouts. Read real reviews, verify live transactions, and claim green rewards.
          </p>
        </div>

        {/* --- MODULE 8: TRUST INDICATORS OVERVIEW & MODULE 6: SUSTAINABILITY IMPACT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Trust indicators box */}
          <div className="lg:col-span-6 bg-white border border-slate-150/70 p-6 sm:p-8 rounded-[2rem] shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-extrabold text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-full uppercase">
                Enterprise Credibility
              </span>
              <h3 className="text-xl font-black text-slate-900">Registered Trust Metrics</h3>
              <p className="text-xs text-slate-500">
                Independent platform telemetry validating instantaneous liquid payouts with military-grade privacy.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wide flex items-center gap-1">
                  <Users size={12} className="text-teal-500" /> Sellers Served
                </span>
                <span className="text-xl font-extrabold text-slate-900 tracking-tight mt-2 block">
                  5,248,320+ Our Users
                </span>
                <span className="text-[9px] text-emerald-600 font-extrabold mt-0.5">✔ Active pan India</span>
              </div>

              <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wide flex items-center gap-1">
                  <Star size={12} className="text-amber-500 fill-amber-500" /> Platform Rating
                </span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-xl font-extrabold text-slate-900">4.92 / 5.0</span>
                  <span className="text-[10px] text-slate-400 font-bold">Grade</span>
                </div>
                <span className="text-[9px] text-slate-400 font-medium">Over 230k Google audits</span>
              </div>

              <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wide flex items-center gap-1">
                  <ShieldCheck size={12} className="text-blue-500" /> Data Safety
                </span>
                <span className="text-xl font-extrabold text-slate-900 mt-2 block">
                  100% Cryptographic
                </span>
                <span className="text-[9px] text-blue-600 font-extrabold mt-0.5">MIL-SPEC 3-pass overwrite</span>
              </div>

              <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wide flex items-center gap-1">
                  <IndianRupee size={12} className="text-emerald-500" /> Disbursed Capital
                </span>
                <span className="text-xl font-extrabold text-slate-900 mt-2 block font-mono">
                  ₹{(cashDealt / 10000000).toFixed(2)} Cr
                </span>
                <span className="text-[9px] text-teal-600 font-extrabold mt-0.5 flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" /> Spot liquid flow
                </span>
              </div>
            </div>
            
            <div className="border-t border-slate-100 pt-4 flex items-center gap-3 text-slate-500">
              <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
              <p className="text-[10px] leading-relaxed font-semibold">
                Every trade-in triggers secure digital memory sanitation, wiping financial logs, credentials, and cache folders forever. Certified and audit-ready post-pickup.
              </p>
            </div>
          </div>

          {/* Sustainability Impact box (Module 6) */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 text-white p-6 sm:p-8 rounded-[2rem] shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
            
            <div className="space-y-2 relative z-10">
              <div className="inline-flex items-center gap-1 bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">
                <Leaf size={10} />
                <span>Zero Landfill Initiative</span>
              </div>
              <h3 className="text-xl font-black tracking-tight text-white">Your Environmental Footprint</h3>
              <p className="text-xs text-slate-400 max-w-sm">
                Trading in devices extends their lifecycle, reducing mining for key elements like cobalt, copper, and precious gold.
              </p>
            </div>

            <div className="space-y-5 my-6 relative z-10">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                    <Trash2 size={15} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">Toxic E-Waste Blocked</span>
                    <span className="text-[10px] text-slate-500 font-medium">Prevented soil contamination</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-teal-400 block font-mono">
                    {kgEwaste.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg
                  </span>
                  <span className="text-[9px] text-emerald-500 font-black">+0.04g/sec live ticks</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Atom size={15} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">GHG Emissions Prevented</span>
                    <span className="text-[10px] text-slate-500 font-medium">Carbon emissions saved</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-emerald-400 block font-mono">
                    {co2Avoided.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })} Tonnes
                  </span>
                  <span className="text-[9px] text-emerald-500 font-bold">Prevented carbon sink</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <ShieldCheck size={15} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">Equivalent Forest Area</span>
                    <span className="text-[10px] text-slate-500 font-medium">Estimated forest absorption</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-blue-400 block font-mono">
                    {treesSaved.toLocaleString()} Mature Trees
                  </span>
                  <span className="text-[9px] text-blue-500 font-semibold">Active oxygen replacement</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-3 text-[10px] text-slate-400">
              💡 <strong className="text-white font-bold">Eco Tip:</strong> Trading in 1 single tablet prevents approximately 120 grams of raw heavy metal pollutants from leaking into regional crop irrigation sources.
            </div>
          </div>

        </div>

        {/* --- MODULE 2: LIVE ACTIVITY FEED (REAL-TIME SOCIAL PROOF) --- */}
        <div className="bg-white border border-slate-150 p-6 sm:p-8 rounded-[2rem] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live Dispatch Network
              </span>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Real-Time Transactions Stream</h3>
              <p className="text-xs text-slate-500">
                Recent device lock-ins and payment disbursement activities validated across our 12 Indian hub cities.
              </p>
            </div>
            <div className="bg-slate-100 flex items-center gap-2 px-3.5 py-1.5 rounded-full text-slate-600 font-bold text-xs shrink-0 self-start sm:self-center">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Telemetry: 100% Operational</span>
            </div>
          </div>

          <div className="relative overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <AnimatePresence idx-marker="live-feed-animation">
              {liveEvents.slice(0, 4).map((evt, idx) => (
                <motion.div
                  key={evt.id}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className={`border p-4 rounded-2xl flex flex-col justify-between space-y-3 hover:translate-y-[-2px] transition-all ${
                    idx === 0 
                      ? "bg-gradient-to-br from-teal-50/50 via-slate-50/50 to-white border-teal-200/80 shadow-xs" 
                      : "bg-white border-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                      <MapPin size={10} className="text-slate-400" /> {evt.city}
                    </span>
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                      idx === 0 
                        ? "bg-emerald-100 text-emerald-800 animate-pulse" 
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {evt.timeAgo}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-black text-xs text-slate-850 truncate">{evt.device}</h4>
                    <p className="text-[11px] font-bold text-slate-600">
                      Disbursed: <span className="text-teal-600 font-extrabold font-mono text-xs">₹{evt.payout.toLocaleString("en-IN")}</span>
                    </p>
                  </div>

                  <div className="border-t border-slate-50 pt-2 flex items-center justify-between text-[10px]">
                    <span className="text-slate-400 font-medium truncate">Seller: {evt.name}</span>
                    <span className="text-slate-500 font-extrabold flex items-center gap-0.5 select-none shrink-0 text-[9px] uppercase tracking-wide">
                      ⚡ {evt.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* --- MODULE 4: TRENDING DEVICES SECTION --- */}
        <div className="bg-white border border-slate-150 p-6 sm:p-8 rounded-[2rem] shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                <TrendingUp size={11} />
                Market Value Trends
              </span>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Highly Demanded Resale Devices</h3>
              <p className="text-xs text-slate-500">
                Check current locked quotes of high demand hardware before pricing fluctuates. Lock in high values immediately.
              </p>
            </div>

            {/* Selector tabs */}
            <div className="flex flex-wrap gap-1 bg-slate-50 border border-slate-100 p-1 rounded-xl self-start md:self-end">
              {(["all", "Most Sold This Week", "Highest Buyback Value", "Trending Near You"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[10px] sm:text-xs font-black px-3 py-1.5 rounded-lg transition-all ${
                    activeTab === tab
                      ? "bg-slate-950 text-white shadow-xs"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {tab === "all" ? "🌐 View All" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {filteredTrending.map((dev) => (
              <div 
                key={dev.id} 
                className="bg-slate-50/55 border border-slate-100 rounded-2xl p-4 flex flex-col justify-between space-y-4 hover:border-slate-300 hover:shadow-xs transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] bg-slate-200/70 text-slate-700 font-extrabold px-1.5 py-0.5 rounded-sm capitalize">
                      {dev.category.replace(" This Week", "")}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${dev.avatarBg} text-white flex items-center justify-center shrink-0`}>
                      <Smartphone size={14} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs text-slate-900 truncate tracking-tight">{dev.name}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold truncate">Appraisal Index</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 border-t border-slate-100 pt-3">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Est. Buyback Tier</span>
                  <span className="text-xs font-black text-slate-900 font-mono block">{dev.price}</span>
                  <span className="text-[9px] text-emerald-600 font-extrabold block">{dev.extraText}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- MODULE 5: CUSTOMER VIDEO TESTIMONIALS (Simulated Shorts format) --- */}
        <div className="bg-white border border-slate-150 p-6 sm:p-8 rounded-[2rem] shadow-xs space-y-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              <Play size={10} className="fill-indigo-700" />
              Sellers Video Diaries
            </span>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Authentic Video Feedbacks</h3>
            <p className="text-xs text-slate-500">
              Watch simple smartphone video diaries shared by verified sellers detailing their quick audit and UPI receipt experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {VIDEO_TESTIMONIALS.map((vt) => {
              const isPlaying = !!videoPlaying[vt.id];
              const isMuted = !videoSound[vt.id];

              return (
                <div 
                  key={vt.id}
                  className="bg-slate-900 overflow-hidden rounded-3xl border border-slate-800 shadow-md flex flex-col relative group text-white h-[360px]"
                >
                  {/* Backdrop simulated screen */}
                  <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-900/30 via-slate-950/60 to-slate-950 flex flex-col justify-between p-4">
                    
                    {/* Top items: Rating, Sound toggler */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
                        {[...Array(vt.rating)].map((_, i) => (
                          <Star key={i} size={11} className="text-amber-400 fill-amber-400 shrink-0" />
                        ))}
                      </div>
                      <button 
                        onClick={() => toggleVideoSound(vt.id)}
                        className="w-7 h-7 bg-black/40 backdrop-blur-md hover:bg-black/60 rounded-full flex items-center justify-center text-white transition pointer-events-auto"
                        title={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                      </button>
                    </div>

                    {/* Middle: Centered Overlay Play trigger */}
                    <div className="flex justify-center items-center">
                      <button 
                        onClick={() => toggleVideoPlay(vt.id)}
                        className="w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/20 transition duration-300 transform group-hover:scale-110"
                      >
                        {isPlaying ? (
                          <Pause size={20} className="fill-white" />
                        ) : (
                          <Play size={20} className="fill-white ml-0.5" />
                        )}
                      </button>
                    </div>

                    {/* Bottom items: Text, Name overlay, progress bar */}
                    <div className="space-y-3 bg-gradient-to-t from-black via-black/80 to-transparent p-1 pt-4 -mx-1">
                      <p className="text-[11px] leading-relaxed text-slate-200 line-clamp-3 italic px-1">
                        "{vt.quote}"
                      </p>
                      
                      <div className="flex items-center justify-between px-1 border-t border-white/5 pt-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full bg-gradient-to-tr ${vt.avatarBg} text-[10px] font-black flex items-center justify-center text-white shrink-0`}>
                            {vt.name[0]}
                          </div>
                          <div>
                            <span className="text-[10px] font-black text-white block leading-tight">{vt.name}</span>
                            <span className="text-[8px] text-slate-400 leading-none">{vt.role}</span>
                          </div>
                        </div>
                        <span className="text-[9px] bg-emerald-500/80 border border-emerald-400/20 text-white font-extrabold px-1.5 py-0.5 rounded-sm">
                          {vt.payout}
                        </span>
                      </div>

                      {/* Video dynamic seeker progress bar animation */}
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden w-full relative">
                        {isPlaying ? (
                          <div className="absolute top-0 bottom-0 left-0 bg-emerald-500 rounded-full animate-[loading_12s_linear_infinite]" style={{ width: "100%" }} />
                        ) : (
                          <div className="h-full bg-teal-500" style={{ width: "18%" }} />
                        )}
                      </div>
                    </div>

                  </div>

                  {/* Aesthetic mock audio spectrum blocks */}
                  {isPlaying && (
                    <div className="absolute bottom-16 right-3 flex items-end gap-0.5 h-6 z-10 pointer-events-none">
                      <div className="w-0.5 bg-emerald-400 rounded-full animate-[sound-bar-1_1s_infinite]" />
                      <div className="w-0.5 bg-emerald-400 rounded-full animate-[sound-bar-2_0.8s_infinite] h-4" />
                      <div className="w-0.5 bg-teal-400 rounded-full animate-[sound-bar-3_1.2s_infinite] h-2" />
                    </div>
                  )}

                  <div className="absolute top-3 left-3 bg-rose-600/90 text-white text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full z-10 pointer-events-none flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-white animate-ping" /> Live Review
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- MODULE 7: LIMITED-TIME BONUS OFFERS --- */}
        <div className="bg-white border border-slate-150 p-6 sm:p-8 rounded-[2rem] shadow-xs space-y-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              <Zap size={11} className="fill-amber-700" />
              Bonus Codes Included
            </span>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Active Resale Incentives</h3>
            <p className="text-xs text-slate-500">
              Apply these certified promotional coupons during dispatch allocation or manual self-appraisal steps to claim cash value multipliers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROMO_OFFERS.map((promo) => {
              const isCopied = copiedPromo === promo.code;
              return (
                <div 
                  key={promo.id}
                  className={`border border-dashed rounded-3xl p-5 flex flex-col justify-between space-y-5 transition-all duration-350 ${promo.colorTheme}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-slate-950 text-white font-extrabold px-2 py-0.5 rounded-md uppercase">
                        {promo.expiry}
                      </span>
                      <Sparkles size={14} className="text-amber-500 fill-amber-500" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 tracking-tight">{promo.title}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                      {promo.description}
                    </p>
                  </div>

                  <div className="bg-white/80 border border-slate-100 rounded-2xl p-3 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Payout Increase</span>
                      <span className="text-xs font-black text-slate-900 font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                        {promo.valueBoost}
                      </span>
                    </div>

                    {/* Copy block */}
                    <button
                      onClick={() => handleCopyCode(promo.code)}
                      className="w-full flex items-center justify-between bg-slate-950 text-white hover:bg-slate-800 text-[10px] font-bold py-2 px-3 rounded-xl transition select-none"
                    >
                      <span className="font-mono">{promo.code}</span>
                      <span className="flex items-center gap-1 font-sans">
                        {isCopied ? (
                          <>
                            <Check size={12} className="text-emerald-400" /> Done
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> Copy Code
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- MODULE 3: SMART TIPS CAROUSEL (Swipeable Educational card block) --- */}
        <div className="bg-white border border-slate-150 p-6 sm:p-8 rounded-[2rem] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                <HelpCircle size={11} className="text-emerald-700" />
                Value Maximizer
              </span>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Resale Preparation Smart Guide</h3>
              <p className="text-xs text-slate-500">
                Learn how prioritizing systematic factory diagnostics can lock in the absolute highest payout grade for your device.
              </p>
            </div>

            {/* Slider arrows */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <button 
                onClick={() => setTipsIndex(prev => Math.max(0, prev - 1))}
                disabled={tipsIndex === 0}
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition ${
                  tipsIndex === 0 
                    ? "border-slate-100 text-slate-300 bg-slate-50 cursor-not-allowed" 
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <ArrowLeft size={16} />
              </button>
              <span className="text-[11px] font-extrabold text-slate-400">
                {tipsIndex + 1} / {SMART_TIPS.length}
              </span>
              <button 
                onClick={() => setTipsIndex(prev => Math.min(SMART_TIPS.length - 1, prev + 1))}
                disabled={tipsIndex === SMART_TIPS.length - 1}
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition ${
                  tipsIndex === SMART_TIPS.length - 1 
                    ? "border-slate-100 text-slate-300 bg-slate-50 cursor-not-allowed" 
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={tipsIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-7 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase">
                      {SMART_TIPS[tipsIndex].bonus}
                    </span>
                    <h4 className="text-lg font-black text-slate-900">{SMART_TIPS[tipsIndex].title}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold">
                    {SMART_TIPS[tipsIndex].desc}
                  </p>
                </div>

                <div className="md:col-span-5 bg-slate-50/70 border border-slate-100 p-4 rounded-2xl">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mb-2.5">
                    Recommended Preparatory Checks
                  </span>
                  <ul className="space-y-1.5">
                    {SMART_TIPS[tipsIndex].steps.map((st, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-605 font-medium leading-relaxed">
                        <CheckCircle2 size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* --- MODULE 1: SUCCESS STORIES (High credibility feedback elements with verified transaction badges) --- */}
        <div className="bg-white border border-slate-150 p-6 sm:p-8 rounded-[2rem] shadow-xs space-y-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              <CheckCircle2 size={11} className="text-teal-700" />
              Circular Success stories
            </span>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Verified Customer Journeys</h3>
            <p className="text-xs text-slate-500">
              Read transparent accounts of users who avoided regional dump sites and earned instantaneous doorstep UPI liquid funds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6 flex flex-col justify-between space-y-6 hover:shadow-xs transition">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-800 text-[9px] font-extrabold px-2.0 py-0.5 rounded-full uppercase tracking-wider">
                    ✔ Verified Transaction
                  </span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900 tracking-tight">Perfect appraisal on degraded screen!</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  "I was expecting a large markdown because my Galaxy Ultra's screen was heavily back-scratched. The dispatch agent in Bangalore visually verified it, double-checked structural pixel bleed, and disbursed a clean ₹65,200 payout right in front of me."
                </p>
              </div>
              <div className="border-t border-slate-100/70 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    A
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-slate-800 block">Abhilash Gowda</span>
                    <span className="text-[9px] text-slate-400 font-bold block">Sold: Galaxy Ultra</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Payout</span>
                  <span className="text-[11px] font-black text-slate-900 font-mono">₹65,200</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6 flex flex-col justify-between space-y-6 hover:shadow-xs transition">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-800 text-[9px] font-extrabold px-2.0 py-0.5 rounded-full uppercase tracking-wider">
                    ✔ Verified Transaction
                  </span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900 tracking-tight">E-Waste contribution certificate sent!</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  "Really satisfied with how transparent the recycling footprint calculation is. Sold my ancient student PC and received an official certificate documenting 34kg carbon emission saved, along with direct liquid cash immediately."
                </p>
              </div>
              <div className="border-t border-slate-100/70 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    S
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-slate-800 block">Siddharth Sen</span>
                    <span className="text-[9px] text-slate-400 font-bold block">Sold: Core i5 Windows</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Payout</span>
                  <span className="text-[11px] font-black text-slate-900 font-mono">₹14,500</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50/50 border border-slate-100 rounded-3xl p-6 flex flex-col justify-between space-y-6 hover:shadow-xs transition">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-800 text-[9px] font-extrabold px-2.0 py-0.5 rounded-full uppercase tracking-wider">
                    ✔ Verified Transaction
                  </span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900 tracking-tight">Traded multiple items cleanly!</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                  "I had a couple of unusable tablets and a dead work MacBook collecting attic dust. The doorstep executive picked up all three items in a single combined dispatch visit and processed the ₹92,000 transaction with secure data overwrite."
                </p>
              </div>
              <div className="border-t border-slate-100/70 pt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    V
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-slate-800 block">Vandana Iyer</span>
                    <span className="text-[9px] text-slate-400 font-bold block">Sold: iPad Mini + Mac</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Payout</span>
                  <span className="text-[11px] font-black text-slate-900 font-mono">₹92,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
