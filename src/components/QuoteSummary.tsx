import React, { useState } from "react";
import { motion } from "motion/react";
import { Category, Brand, DeviceModel, DeviceVariant, ConditionInfo, Booking } from "../types";
import { CITIES } from "../data/devices";
import { ShieldCheck, Truck, Zap, CreditCard, CheckCircle, MapPin, Calendar, Clock, Lock, ArrowLeft, Coins, Smartphone } from "lucide-react";

interface QuoteSummaryProps {
  quote: {
    category: Category;
    brand: Brand;
    model: DeviceModel;
    variant: DeviceVariant;
    condition: ConditionInfo;
    basePrice: number;
    estimatedPrice: number;
  };
  onBackToSelector: () => void;
  onBookingConfirmed: (newBooking: Booking) => void;
}

export default function QuoteSummary({ quote, onBackToSelector, onBookingConfirmed }: QuoteSummaryProps) {
  // Booking Form States
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState(CITIES[0]);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("10:00 AM - 01:00 PM");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "bank-transfer" | "cash">("upi");
  const [paymentDetails, setPaymentDetails] = useState("");

  // Map pin simulation
  const [isMapPinning, setIsMapPinning] = useState(false);
  const [pinMessage, setPinMessage] = useState("Location pin default. GPS coordinates locked.");
  const [simulatedCoords, setSimulatedCoords] = useState({ lat: 12.9716, lng: 77.5946 }); // default bangalore

  // Error/validation messages
  const [errorText, setErrorText] = useState("");

  // Form Submit Handler
  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    // Simple validations
    if (!name.trim()) {
      setErrorText("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setErrorText("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!address.trim()) {
      setErrorText("Please enter your complete pickup address.");
      return;
    }
    if (!pickupDate) {
      setErrorText("Please select your preferred pickup date.");
      return;
    }
    if (paymentMethod !== "cash" && !paymentDetails.trim()) {
      setErrorText(`Please enter your ${paymentMethod === "upi" ? "UPI Address" : "Bank Details"}.`);
      return;
    }

    // Success: create final booking item
    const bookingId = "PBB-" + Math.floor(100000 + Math.random() * 900000);
    const newBooking: Booking = {
      id: bookingId,
      deviceCategory: quote.category.id,
      deviceBrand: quote.brand.name,
      deviceModel: quote.model.name,
      deviceVariant: quote.variant.name,
      deviceCondition: quote.condition.type,
      finalQuote: quote.estimatedPrice,
      customerName: name,
      customerPhone: phone,
      customerEmail: email || "customer@phonebuyback.com",
      address,
      city,
      latitude: simulatedCoords.lat,
      longitude: simulatedCoords.lng,
      pickupDate,
      pickupTime,
      paymentMethod,
      paymentDetails: paymentMethod === "cash" ? "Cash-on-Delivery handover" : paymentDetails,
      status: "scheduled",
      createdAt: new Date().toISOString()
    };

    onBookingConfirmed(newBooking);
  };

  // Simulate picking coordinates from standard map drawer
  const triggerMapPin = () => {
    setIsMapPinning(true);
    setTimeout(() => {
      // Simulate random coordinates within Bangalore/Mumbai region
      const randomLat = (12.9 + Math.random() * 0.1).toFixed(4);
      const randomLng = (77.5 + Math.random() * 0.1).toFixed(4);
      setSimulatedCoords({ lat: parseFloat(randomLat), lng: parseFloat(randomLng) });
      setPinMessage(`🎯 GPS Pin Lock active at [${randomLat}, ${randomLng}]`);
      setIsMapPinning(false);
    }, 900);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      
      {/* Back link */}
      <button
        onClick={onBackToSelector}
        id="btn-quote-back"
        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-semibold mb-8 transition"
      >
        <ArrowLeft size={16} />
        Diagnostics Summary
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Dynamic Quote Display + Simulated Market Rates */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-tr from-slate-900 to-slate-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden border border-slate-700">
            {/* background patterns */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />

            <div className="space-y-4 relative z-10">
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                🔒 Estimate Locked
              </span>
              
              <div>
                <span className="text-slate-400 text-xs font-semibold uppercase block">
                  {quote.brand.name} • {quote.category.name}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-0.5">
                  {quote.model.name}
                </h3>
                <p className="text-slate-300 text-xs mt-1 italic font-medium">
                  {quote.variant.name} • Diagnostic: {quote.condition.name}
                </p>
              </div>

              <div className="border-t border-slate-700/60 pt-4 pb-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                  Guaranteed Instant Payout Quote
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-yellow-400">
                    ₹{quote.estimatedPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{Math.round(quote.basePrice * 1.25).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Bullet details regarding the verification */}
              <div className="space-y-2 border-t border-slate-700/60 pt-4 text-xs font-medium text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                  <span>No sudden doorstep margin cuts</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={14} className="text-blue-400 shrink-0" />
                  <span>Free professional pickup agent dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={14} className="text-yellow-400 shrink-0" />
                  <span>Military-grade permanent secure data wipe</span>
                </div>
              </div>
            </div>
          </div>

          {/* Market Demand Simulation Chart Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-100/50 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              Real-Time Market Demand Analysis
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Price values for old {quote.category.id} items degrade by over 2.4% weekly. Demand for the <span className="font-bold text-slate-800">{quote.model.name}</span> in {city} is currently <span className="font-extrabold text-emerald-600">HIGH (9.8/10)</span>. Lock in this quote immediately before market recalibration.
            </p>

            {/* Simulated mini timeline bar */}
            <div className="bg-slate-50 p-3 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider block font-bold text-slate-400">Lock Window Status</span>
                <span className="text-xs font-semibold text-slate-700">48-Hour Price Freeze Enabled</span>
              </div>
              <span className="text-xs font-extrabold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-xl">
                Locked
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: BOOKING FLOW FORM */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-xl shadow-slate-100/50">
          <div className="space-y-1 mb-6">
            <h3 className="text-xl font-extrabold text-slate-900">
              Book Home Doorstep Pickup
            </h3>
            <p className="text-sm text-slate-500">
              Our pickup executive will inspect the device, execute a secure data wipe, and issue direct payment instantly.
            </p>
          </div>

          <form onSubmit={handleSubmitBooking} className="space-y-6">
            {/* Form Error Field */}
            {errorText && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-rose-50 border border-rose-100 rounded-xl p-3.5 text-rose-800 text-xs font-bold"
              >
                ⚠️ {errorText}
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide block">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  id="booking-name-input"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-blue-300 focus:bg-white text-slate-800 rounded-xl text-sm transition focus:outline-none"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide block">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 9876543210"
                  id="booking-phone-input"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-blue-300 focus:bg-white text-slate-800 rounded-xl text-sm transition focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email (Optional) */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide block">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rsharma@gmail.com"
                  id="booking-email-input"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-blue-300 focus:bg-white text-slate-800 rounded-xl text-sm transition focus:outline-none"
                />
              </div>

              {/* Serviceable City */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide block">
                  Select Hub City <span className="text-rose-500">*</span>
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  id="booking-city-select"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-300 bg-white transition cursor-pointer"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Address with Premium Simulated Map GPS Lock */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wide block">
                Doorstep Pickup Address <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Flat 301, Tower B, Prestige Palms, Indiranagar"
                id="booking-address-input"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-blue-300 focus:bg-white text-slate-800 rounded-xl text-sm transition focus:outline-none resize-none"
              />

              {/* Visual Map Pin Simulation Widget */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/60 mt-2 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-blue-500 shrink-0" size={18} />
                    <span className="text-xs font-bold text-slate-700">Digital Map Pin Locator</span>
                  </div>
                  <button
                    type="button"
                    onClick={triggerMapPin}
                    id="btn-trigger-gps"
                    className="text-[11px] bg-blue-50 hover:bg-blue-100 text-blue-700 font-extrabold px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                  >
                    {isMapPinning ? "Acquiring SAT coordinates..." : "Auto-Detect Location GPS"}
                  </button>
                </div>
                
                {/* Simulated visual geographic grid layout */}
                <div className="h-24 bg-gradient-to-tr from-sky-50 via-slate-100 to-sky-100 rounded-xl border border-slate-200/50 relative overflow-hidden flex items-center justify-center">
                  {/* Grid lines styling */}
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-20 pointer-events-none">
                    <div className="border border-slate-600/30 w-full h-full" />
                    <div className="border border-slate-600/30 w-full h-full" />
                    <div className="border border-slate-600/30 w-full h-full" />
                    <div className="border border-slate-600/30 w-full h-full" />
                    <div className="border border-slate-600/30 w-full h-full" />
                    <div className="border border-slate-600/30 w-full h-full" />
                  </div>
                  {/* Glowing custom GPS target marker */}
                  <div className="absolute flex flex-col items-center">
                    <div className="relative">
                      <span className="absolute -top-1 -left-1 w-5 h-5 bg-blue-500 rounded-full animate-ping opacity-75" />
                      <div className="w-3.5 h-3.5 bg-blue-600 rounded-full border-2 border-white relative z-10 shadow-md" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 left-2 text-[8px] font-mono text-slate-400 bg-white/80 px-2 py-0.5 rounded shadow-xs">
                    {pinMessage}
                  </span>
                </div>
              </div>
            </div>

            {/* Schedule Date & Preferred Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide block">
                  Preferred Pickup Date <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    id="booking-date-input"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-blue-300 focus:bg-white text-slate-800 rounded-xl text-sm transition focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wide block">
                  Preferred Time Slot <span className="text-rose-500">*</span>
                </label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  id="booking-time-select"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-300 bg-white transition cursor-pointer"
                >
                  <option value="10:00 AM - 01:00 PM">10:00 AM - 01:00 PM (Morning)</option>
                  <option value="01:00 PM - 04:00 PM">01:00 PM - 04:00 PM (Afternoon)</option>
                  <option value="04:00 PM - 07:00 PM">04:00 PM - 07:00 PM (Evening)</option>
                </select>
              </div>
            </div>

            {/* PAYMENT INSTANT GATEWAY INTERFACE */}
            <div className="border-t border-slate-100 pt-6 space-y-4">
              <div className="space-y-1">
                <h4 className="text-sm font-extrabold text-slate-900">
                  Select Payout Method
                </h4>
                <p className="text-xs text-slate-500">
                  Select where you would like to receive the liquid funds instantly upon validation.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {/* Option 1: UPI */}
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("upi");
                    setPaymentDetails("");
                  }}
                  className={`flex flex-col items-center justify-center p-3 border rounded-xl text-center gap-1.5 active:scale-[0.97] transition-all cursor-pointer ${
                    paymentMethod === "upi"
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-100 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Coins size={18} />
                  <span className="text-xs font-bold">UPI Payment</span>
                </button>

                {/* Option 2: Bank Transfer */}
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("bank-transfer");
                    setPaymentDetails("");
                  }}
                  className={`flex flex-col items-center justify-center p-3 border rounded-xl text-center gap-1.5 active:scale-[0.97] transition-all cursor-pointer ${
                    paymentMethod === "bank-transfer"
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-100 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <CreditCard size={18} />
                  <span className="text-xs font-bold">Bank Transfer</span>
                </button>

                {/* Option 3: Cash */}
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod("cash");
                    setPaymentDetails("Cash Handover");
                  }}
                  className={`flex flex-col items-center justify-center p-3 border rounded-xl text-center gap-1.5 active:scale-[0.97] transition-all cursor-pointer ${
                    paymentMethod === "cash"
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-100 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Coins size={18} className="text-emerald-500" />
                  <span className="text-xs font-bold">Handover Cash</span>
                </button>
              </div>

              {/* Dynamic Payment Field Details */}
              {paymentMethod !== "cash" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-1.5 pt-1"
                >
                  <label className="text-xs font-bold text-slate-600 uppercase block">
                    {paymentMethod === "upi" ? "Enter UPI ID Address *" : "Account Number & IFSC Code *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={paymentDetails}
                    onChange={(e) => setPaymentDetails(e.target.value)}
                    placeholder={
                      paymentMethod === "upi" ? "e.g. rahul@paytm or 9876543210@ybl" : "A/C: 1234567890, IFSC: HDFC0001234"
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-blue-300 focus:bg-white text-slate-800 rounded-xl text-sm transition focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400 font-medium">
                    Funds will be disbursed instantly through our automated payout gateway upon successful inspection.
                  </span>
                </motion.div>
              )}
            </div>

            {/* Note text and major action */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-500 leading-snug block">
                ℹ️ **Our executive will pick up your device from your doorstep.** You will receive a secure inspection token code by email & SMS to match the inspector's validation credentials.
              </span>

              <button
                type="submit"
                id="btn-confirm-booking"
                className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-xl shadow-blue-500/15 cursor-pointer active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Lock size={16} />
                Book Instant Pickup & Lock Payout Rate
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
