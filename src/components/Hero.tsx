import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Smartphone, Laptop, CheckCircle, Sparkles, Shield, DollarSign } from "lucide-react";

interface HeroProps {
  onStartQuote: () => void;
}

export default function Hero({ onStartQuote }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-white py-16 md:py-24">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Animated Circle Gradients */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-10 left-10 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -50, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl"
        />

        {/* Abstract floating tech shapes */}
        <div className="absolute top-20 right-1/4 opacity-10">
          <div className="border border-blue-500 rounded-2xl w-32 h-32 rotate-12 flex items-center justify-center">
            <Smartphone size={48} className="text-blue-600 animate-pulse" />
          </div>
        </div>
        <div className="absolute bottom-20 left-1/4 opacity-10">
          <div className="border border-emerald-500 rounded-2xl w-40 h-40 -rotate-12 flex items-center justify-center">
            <Laptop size={64} className="text-emerald-600" />
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content Left */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium"
            >
              <Sparkles size={16} />
              <span>India's Most Trusted Device Buyback Network</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-none"
            >
              Sell Your Old Devices for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">
                Instant Cash
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-600 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Free doorstep pickup. Instant payment. Best market value guaranteed. Clear your e-waste and get rewarded right at your home or office.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={onStartQuote}
                id="hero-cta-quote"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all cursor-pointer"
              >
                Get Instant Quote
                <ArrowRight size={18} className="animate-bounce-horizontal" />
              </button>
              <button
                onClick={onStartQuote}
                id="hero-cta-sell"
                className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl shadow-md cursor-pointer transition-all active:scale-[0.98]"
              >
                Sell My Device
              </button>
            </motion.div>

            {/* Mini Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 max-w-md mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle size={18} className="text-emerald-500 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">100% Free</h4>
                  <p className="text-slate-500 text-xs mt-0.5">Doorstep pickup</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle size={18} className="text-emerald-500 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">Instant Pay</h4>
                  <p className="text-slate-500 text-xs mt-0.5">UPI, Cash, Transfer</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle size={18} className="text-emerald-500 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">Data Wipe</h4>
                  <p className="text-slate-500 text-xs mt-0.5">Military-grade safety</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Floating UI Simulation Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center [perspective:1000px] z-10"
          >
            {/* Visual Phone with Cash payout layout */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-2xl shadow-slate-200/80 max-w-xs sm:max-w-sm w-full space-y-5 relative">
              <div className="absolute -top-3 -right-3 bg-emerald-500 text-white rounded-full p-2.5 shadow-lg shadow-emerald-500/20">
                <DollarSign size={20} />
              </div>

              {/* simulated phone mockup inner card */}
              <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600">
                    <Smartphone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">iPhone 14 Pro Max</h4>
                    <p className="text-xs text-slate-500">Apple • "Like New"</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Best Quote</span>
                  <span className="text-emerald-600 font-extrabold text-base">₹74,500</span>
                </div>
              </div>

              {/* Progress Stepper illustration */}
              <div className="space-y-3">
                <span className="text-slate-400 font-bold text-xs uppercase tracking-wider block">How it works</span>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">1</div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">Identify specifications & state</p>
                      <p className="text-[11px] text-slate-400">Answer 4 quick diagnostics filters</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">2</div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">Lock estimated fair quote instantly</p>
                      <p className="text-[11px] text-slate-400">No hidden deductions or bait-and-switch</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-emerald-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">3</div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">Free, fast pickup at your door</p>
                      <p className="text-[11px] text-slate-500">Immediate UPI checkout on successful inspection</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* simulated payment popup card with an exit effect */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center gap-3"
              >
                <div className="bg-emerald-500 text-white p-1.5 rounded-full">
                  <Shield size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-emerald-800 leading-none">Instant Cash Transferred</p>
                  <p className="text-[10px] text-emerald-600 mt-0.5 font-medium">✨ Ref: UPI_PBB_774900X</p>
                </div>
                <span className="ml-auto font-extrabold text-emerald-700 text-xs">₹74,500</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
