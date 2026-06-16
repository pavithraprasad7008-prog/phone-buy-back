import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Category, Brand, DeviceModel, DeviceVariant, ConditionInfo, Booking } from "./types";
import { DEFAULT_MODELS } from "./data/devices";
import Hero from "./components/Hero";
import DeviceSelector from "./components/DeviceSelector";
import QuoteSummary from "./components/QuoteSummary";
import OrderTracker from "./components/OrderTracker";
import AdminPanel from "./components/AdminPanel";
import MarketingSections from "./components/MarketingSections";
import SocialFeedSection from "./components/SocialFeedSection";
import { Leaf, Search, Smartphone, ShieldCheck, Lock, Activity, RefreshCw, Smartphone as SmartIcon, Truck, HelpCircle, Coins, ChevronRight, Landmark } from "lucide-react";

export default function App() {
  // 1. Devices lists dynamically persisted
  const [devices, setDevices] = useState<DeviceModel[]>(() => {
    const saved = localStorage.getItem("buyback_devices_v3");
    return saved ? JSON.parse(saved) : DEFAULT_MODELS;
  });

  // 2. Bookings list persisted
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("buyback_bookings");
    if (saved) return JSON.parse(saved);

    // Seed 1 active demo booking out of the box so admin looks populated and interactive on launch
    const seed: Booking = {
      id: "PBB-554902",
      deviceCategory: "mobile",
      deviceBrand: "Apple",
      deviceModel: "iPhone 15 Pro Max",
      deviceVariant: "256 GB Storage",
      deviceCondition: "good",
      finalQuote: 80750,
      customerName: "Devanand Sree",
      customerPhone: "9845012398",
      customerEmail: "devanand@outlook.com",
      address: "12, 4th Cross, Green Glen Layout, Bellandur",
      city: "Bangalore",
      latitude: 12.9135,
      longitude: 77.6782,
      pickupDate: "2026-06-18",
      pickupTime: "01:00 PM - 04:00 PM",
      paymentMethod: "upi",
      paymentDetails: "devanand@ybl",
      status: "verification-in-progress",
      createdAt: new Date().toISOString()
    };
    return [seed];
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("buyback_devices_v3", JSON.stringify(devices));
  }, [devices]);

  useEffect(() => {
    localStorage.setItem("buyback_bookings", JSON.stringify(bookings));
  }, [bookings]);

  // Current active selections & views
  const [activeQuote, setActiveQuote] = useState<{
    category: Category;
    brand: Brand;
    model: DeviceModel;
    variant: DeviceVariant;
    condition: ConditionInfo;
    basePrice: number;
    estimatedPrice: number;
  } | null>(null);

  // Search tracking ticket query state
  const [trackQuery, setTrackQuery] = useState("");
  const [activeTrackingId, setActiveTrackingId] = useState<string | null>(null);

  // App major view flags: "home" | "admin"
  const [currentMainView, setCurrentMainView] = useState<"home" | "admin">("home");

  // Section Navigation tabs: "all" | "appraiser" | "feed" | "reviews" | "cities" | "impact"
  const [activeTab, setActiveTab] = useState<"all" | "appraiser" | "feed" | "reviews" | "cities" | "impact">("all");

  // Local notification banner
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const displayBanner = (msg: string) => {
    setFeedbackBanner(msg);
    setTimeout(() => {
      setFeedbackBanner(null);
    }, 4500);
  };

  // Handle Quote Confirmed (Start Stepping Steps Form)
  const handleQuoteCalculated = (summary: typeof activeQuote) => {
    setActiveQuote(summary);
    // Smooth scroll up to details
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Create booking ticket callback
  const handleBookingConfirmed = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setActiveTrackingId(newBooking.id);
    setActiveQuote(null); // Close checkout summary list
    displayBanner(`🎉 Booking recorded! Ticket Reference ${newBooking.id} is active.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Update Status from internal user tracker dashboard or admin panel
  const handleUpdateBookingStatus = (bookingId: string, status: Booking["status"]) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
    displayBanner(`✓ Ticket status updated to "${status.replace("-", " ")}"`);
  };

  // Delete booking ticket
  const handleDeleteBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    if (activeTrackingId === bookingId) {
      setActiveTrackingId(null);
    }
    displayBanner(`Removed ticket ${bookingId}`);
  };

  // Update baseline pricing value
  const handleUpdateDevicePrice = (deviceId: string, newPrice: number) => {
    setDevices((prev) =>
      prev.map((dev) => (dev.id === deviceId ? { ...dev, basePrice: newPrice } : dev))
    );
  };

  // Add customized custom device
  const handleAddDevice = (newDev: Omit<DeviceModel, "id">) => {
    const customId = `custom-${Date.now()}`;
    const formatted: DeviceModel = {
      ...newDev,
      id: customId
    };
    setDevices((prev) => [formatted, ...prev]);
  };

  // Safe reset back to selector diagnostic flow
  const handleResetWorkflow = () => {
    setActiveQuote(null);
    setActiveTrackingId(null);
    setTrackQuery("");
    setCurrentMainView("home");
    setActiveTab("appraiser"); // Focus on valuation tab
    
    // scroll smooth to selection layout container
    setTimeout(() => {
      const element = document.getElementById("quote-calculator-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 120);
  };

  // Active tracking item
  const selectedTrackingBooking = bookings.find((b) => b.id === activeTrackingId);

  // Find a booking manually query
  const handleManualTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const queryId = trackQuery.trim().toUpperCase();
    const match = bookings.find((b) => b.id === queryId || b.id.includes(queryId));
    
    if (match) {
      setActiveTrackingId(match.id);
      setActiveQuote(null);
      setCurrentMainView("home");
      displayBanner(`Tracing history for ticket ${match.id}`);
    } else {
      displayBanner("❌ No matching ticket ID found in active records.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-800">
      
      {/* Floating Global feedback toast notifications banner */}
      <AnimatePresence>
        {feedbackBanner && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-slate-800 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-2xl shadow-blue-500/10 text-xs flex items-center gap-3"
          >
            <Activity className="text-blue-400 animate-spin" size={16} />
            <span>{feedbackBanner}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER NAVIGATION PORTAL */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          {/* Logo Brand Name block */}
          <button
            onClick={() => {
              setActiveQuote(null);
              setActiveTrackingId(null);
              setCurrentMainView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 cursor-pointer text-left group"
          >
            <div className="relative flex items-center justify-center">
              {/* Premium Glow Aura under the logo */}
              <div className="absolute -inset-1 bg-teal-500/10 rounded-full blur-md opacity-25 group-hover:opacity-40 transition duration-300" />
              
              <div className="w-[120px] h-[120px] flex items-center justify-center select-none overflow-hidden transition-all duration-300 group-hover:scale-105">
                <img
                  src="/src/assets/images/uploaded_logo_1781597876108.jpg"
                  alt="Phone Buy Back"
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center select-none">
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="text-[#0fa499] font-black text-xl sm:text-2xl tracking-tight uppercase">
                  PHONE
                </span>
                <span className="text-[#10b981] font-extrabold text-[12px] sm:text-[14px] tracking-[0.05em] uppercase">
                  BUY BACK
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-bold tracking-wide mt-1 block leading-none">
                Sell Phone, Get Instant Cash
              </span>
            </div>
          </button>

          {/* Core Controls & search code tracker */}
          <div className="flex items-center gap-4">
            
            {/* Quick Track order form */}
            <form onSubmit={handleManualTrack} className="hidden md:flex items-center relative">
              <input
                type="text"
                placeholder="Track Ticket (e.g. 554902)..."
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                className="w-56 pl-3 pr-8 py-1.5 bg-slate-50 border border-slate-200 text-xs font-bold rounded-lg focus:outline-none focus:border-blue-300 focus:bg-white transition"
              />
              <button
                type="submit"
                id="header-track-submit"
                className="absolute inset-y-0 right-2 w-6 flex items-center text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <Search size={14} />
              </button>
            </form>

            {/* Quick quote action */}
            <button
              onClick={handleResetWorkflow}
              id="header-btn-sell"
              className="text-xs font-extrabold bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition cursor-pointer"
            >
              Sell Device
            </button>

            {/* Admin Hub Transition Toggle */}
            <button
              onClick={() => setCurrentMainView((prev) => (prev === "home" ? "admin" : "home"))}
              id="header-btn-admin-mode"
              className={`text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                currentMainView === "admin"
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Lock size={13} />
              <span>{currentMainView === "admin" ? "Back to Site" : "Admin Panel"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* CORE FRAME LAYOUT */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentMainView === "admin" ? (
            <motion.div
              key="admin-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <AdminPanel
                bookings={bookings}
                devices={devices}
                onUpdateBookingStatus={handleUpdateBookingStatus}
                onDeleteBooking={handleDeleteBooking}
                onUpdateDevicePrice={handleUpdateDevicePrice}
                onAddDevice={handleAddDevice}
              />
            </motion.div>
          ) : (
            <div className="space-y-4">
              
              {/* If user is active in checking coordinates/booking */}
              {activeQuote ? (
                <div className="bg-slate-50">
                  <QuoteSummary
                    quote={activeQuote}
                    onBackToSelector={() => setActiveQuote(null)}
                    onBookingConfirmed={handleBookingConfirmed}
                  />
                </div>
              ) : selectedTrackingBooking ? (
                // If user is actively tracking an order
                <div className="bg-slate-50">
                  <OrderTracker
                    booking={selectedTrackingBooking}
                    onChangeStatus={(stat) => handleUpdateBookingStatus(selectedTrackingBooking.id, stat)}
                    onPlaceAnother={handleResetWorkflow}
                  />
                </div>
              ) : (
                // DEFAULT HOME LOBBY ROW
                <div className="space-y-0">
                  <Hero onStartQuote={handleResetWorkflow} />
                  
                  {/* DYNAMIC SECTION-BY-SECTION NAV DECK */}
                  <div className="sticky top-[118px] md:top-[120px] z-30 bg-slate-50/90 backdrop-blur-md border-b border-slate-200/60 py-3.5 px-4 mb-4">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h4 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Browse Platform</h4>
                        <span className="text-xs font-black text-slate-900 mt-1 block">EXPLORE BY SECTION</span>
                      </div>
                      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-full">
                        {[
                          { id: "all", label: "✨ View All", icon: RefreshCw },
                          { id: "appraiser", label: "📱 Device Appraiser", icon: Smartphone },
                          { id: "feed", label: "📢 Live Trust Feed", icon: Activity },
                          { id: "reviews", label: "⭐️ Customer Reviews", icon: ShieldCheck },
                          { id: "cities", label: "📍 Active Cities", icon: Truck },
                          { id: "impact", label: "🌍 CSR Sustainability", icon: Leaf }
                        ].map((btn) => {
                          const Icon = btn.icon;
                          const isSel = activeTab === btn.id;
                          return (
                            <button
                              key={btn.id}
                              onClick={() => {
                                setActiveTab(btn.id as any);
                                // Scroll smoothly to the target section or top of body wrapper
                                setTimeout(() => {
                                  const targetId = btn.id === "all" || btn.id === "appraiser" 
                                    ? "quote-calculator-section" 
                                    : btn.id === "feed" 
                                    ? "social-community-feed" 
                                    : btn.id === "reviews"
                                    ? "testimonials-section"
                                    : btn.id === "cities"
                                    ? "serviceable-cities-section"
                                    : "about-us-section";
                                  const el = document.getElementById(targetId);
                                  if (el) {
                                    el.scrollIntoView({ behavior: "smooth", block: "center" });
                                  }
                                }, 100);
                              }}
                              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer select-none ${
                                isSel
                                  ? "bg-[#0fa499] text-white shadow-md shadow-teal-500/15 animate-pulse"
                                  : "bg-white hover:bg-slate-100 border border-slate-200/80 text-slate-600 hover:text-slate-950"
                              }`}
                            >
                              <Icon size={13} />
                              <span>{btn.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <div className="space-y-0">
                      {/* 1. Value Appraiser section */}
                      {(activeTab === "all" || activeTab === "appraiser") && (
                        <motion.div
                          key="section-appraiser"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="relative"
                        >
                          <DeviceSelector onQuoteCalculated={handleQuoteCalculated} />
                        </motion.div>
                      )}

                      {/* 2. Dynamic interactive social proof & community hub columns */}
                      {(activeTab === "all" || activeTab === "feed") && (
                        <motion.div
                          key="section-feed"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <SocialFeedSection />
                        </motion.div>
                      )}

                      {/* 3. Guarantees and/or locations/mission */}
                      {(activeTab === "all" || activeTab === "reviews" || activeTab === "cities" || activeTab === "impact") && (
                        <motion.div
                          key="section-marketing"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <MarketingSections 
                            viewMode={
                              activeTab === "all" 
                                ? "all" 
                                : activeTab === "reviews" 
                                ? "reviews" 
                                : activeTab === "cities" 
                                ? "cities" 
                                : "about"
                            } 
                          />
                        </motion.div>
                      )}
                    </div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER METRICS PORTAL */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs leading-relaxed">
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-[120px] h-[120px] flex items-center justify-center select-none overflow-hidden bg-slate-900 border border-slate-800 p-1 rounded-lg text-white shadow-lg">
                <img
                  src="/src/assets/images/uploaded_logo_1781597876108.jpg"
                  alt="Phone Buy Back"
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col select-none">
                <div className="flex items-baseline gap-1 leading-none">
                  <span className="text-[#0fa499] font-black text-base tracking-tight uppercase">
                    PHONE
                  </span>
                  <span className="text-[#10b981] font-extrabold text-[10px] tracking-[0.05em] uppercase">
                    BUY BACK
                  </span>
                </div>
                <span className="text-[9px] text-slate-500 font-bold tracking-wide mt-0.5 block leading-none">
                  Sell Phone, Get Instant Cash
                </span>
              </div>
            </div>
            <p className="text-slate-500">
              India's premium automated checkout network recycling mobile devices, tablets, MacBooks, and high performance PCs for liquid instantly.
            </p>
            <p className="text-slate-600">
              Authorized E-Waste Transporter Licence Approved under Reg No: UP-PCB_2026_HW_00984
            </p>
          </div>

          {/* Quick links block */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">Serviceable Cities</h4>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500">
              <span>• Bangalore Hub</span>
              <span>• New Delhi NCR</span>
              <span>• Mumbai Metro</span>
              <span>• Hyderabad Tech</span>
              <span>• Chennai Central</span>
              <span>• Pune Zone</span>
            </div>
          </div>

          {/* Trust assurances */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">Our Assurances</h4>
            <ul className="space-y-2 text-slate-500 text-[11px]">
              <li className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span>Zero Deductions on locked estimates</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span>Military-Grade cryptographical data wipe</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Lock size={14} className="text-blue-500" />
                <span>100% legal recycler purchase invoice</span>
              </li>
            </ul>
          </div>

          {/* Contact helpDesk */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">Operations Helpdesk</h4>
            <p className="text-slate-500">
              Have questions regarding physical on-site courier diagnostics or payout values? Reach our support desk 24/7.
            </p>
            <p className="text-white font-bold">
              Email: corporate-buyback@phonebuyback.in
            </p>
            <p className="text-xs text-blue-400 font-extrabold">
              ☎ Helpline: 1800-419-BUYBACK (Toll-Free)
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-4">
          <p>© 2026 Phone Buy Back Technologies Private Limited. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#about-us-section" className="hover:text-slate-400">E-Waste Policy</a>
            <a href="#quote-calculator-section" className="hover:text-slate-400">Terms of Appraisal</a>
            <a href="#why-choose-us-section" className="hover:text-slate-400">Privacy & Data WIP Policy</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
