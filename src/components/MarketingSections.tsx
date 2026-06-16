import React, { useState } from "react";
import { motion } from "motion/react";
import { CITIES, REVIEWS } from "../data/devices";
import { Truck, DollarSign, ShieldCheck, Scale, Compass, Search, Star, MessageSquareCode, Leaf, Globe2, HelpCircle } from "lucide-react";

interface MarketingSectionsProps {
  viewMode?: "all" | "guarantees" | "reviews" | "cities" | "about";
}

export default function MarketingSections({ viewMode = "all" }: MarketingSectionsProps) {
  const [cityQuery, setCityQuery] = useState("");

  const filteredCities = CITIES.filter((city) =>
    city.toLowerCase().includes(cityQuery.toLowerCase())
  );

  return (
    <div className={`space-y-16 ${viewMode === "all" ? "py-12" : "py-4"} bg-white`}>
      
      {/* 6. WHY CHOOSE US SECTION */}
      {(viewMode === "all" || viewMode === "guarantees") && (
        <section id="why-choose-us-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <span className="text-[10px] bg-blue-50 border border-blue-100 text-blue-700 font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
              Premium Guarantee
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Trusted by Over 5 Million Sellers?
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              We provide a transparent resale ecosystem backed by real values and instantaneous payouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 hover:shadow-lg transition-all space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Truck size={22} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm">Free Doorstep Pickup</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                No need to walk out in the traffic. Our certified physical executive picks up the device right from your living room or office desk for 100% free.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 hover:shadow-lg transition-all space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <DollarSign size={22} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm">Instant Spot payment</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Upon visual verification, the amount is sent instantly via liquid cash or immediate UPI transfer on the spot. No delayed audits or waiting cycles.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 hover:shadow-lg transition-all space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Scale size={20} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm">Transparent Valuation</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Our automated quote algorithm values storage capacity specs, current hardware wear, and immediate brand demand, locking in the market's highest tier rates.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 hover:shadow-lg transition-all space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm">Secure Military-Grade Wipe</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Worried about old accounts or photos? We perform a military-grade permanent rewrite secure wipe, releasing a digital destruction audit certificate.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 7. CUSTOMER REVIEWS SECTION */}
      {(viewMode === "all" || viewMode === "reviews") && (
        <section id="testimonials-section" className="bg-slate-50 border-y border-slate-100 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
              <span className="text-[10px] bg-emerald-50 border border-emerald-100 text-emerald-800 font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                Testimonials
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Verified Seller feedback
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                We buy directly from retail customers with high integrity standards. Check our stellar success stories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {REVIEWS.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-3xl p-6 border border-slate-150 shadow-xs flex flex-col justify-between hover:shadow-md transition"
                >
                  <div className="space-y-4">
                    {/* Rating Stars */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}
                        />
                      ))}
                    </div>

                    {/* Comment */}
                    <p className="text-slate-650 text-xs italic leading-relaxed">
                      "{review.comment}"
                    </p>
                  </div>

                  <div className="border-t border-slate-100/80 pt-4 mt-6 flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-blue-700 text-white font-extrabold text-xs rounded-full flex items-center justify-center shrink-0">
                      {review.avatarLetter}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-850 text-xs">{review.name}</h4>
                      <p className="text-[10px] text-slate-400 leading-tight">
                        Sold: <strong className="text-slate-600 font-bold">{review.deviceSold}</strong>
                      </p>
                      <p className="text-[10px] text-emerald-600 font-extrabold mt-0.5">
                        Earned: ₹{review.payout.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. SERVICEABLE CITIES SECTION */}
      {(viewMode === "all" || viewMode === "cities") && (
        <section id="serviceable-cities-section" className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] bg-blue-50 border border-blue-100 text-blue-700 font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
              Presence in India
            </span>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Hub Serviceable Cities
            </h2>
            <p className="text-xs text-slate-500 font-medium max-w-md mx-auto">
              Our certified doorstep team can collect within 2 hours of quote lock in any block of these hub metropolises.
            </p>
          </div>

          {/* Search tool for service hubs */}
          <div className="relative max-w-sm mx-auto mb-6">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <Search size={15} />
            </span>
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Type your city name (e.g., Chennai)..."
              id="city-search"
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-400 focus:bg-white transition"
            />
          </div>

          {filteredCities.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {filteredCities.map((city) => (
                <div
                  key={city}
                  className="bg-slate-50 border border-slate-200/60 rounded-xl p-3 text-center flex items-center justify-center gap-1.5 hover:bg-white hover:border-blue-300 hover:shadow-xs transition cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-xs font-bold text-slate-850">{city}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-6 border border-dashed border-slate-200 rounded-xl">
              <p className="text-slate-500 font-bold text-xs">Unserviceable Location</p>
              <p className="text-slate-400 text-[10px] mt-0.5">We are currently launching dispatch services in this region shortly.</p>
            </div>
          )}
        </section>
      )}

      {/* 9. ABOUT SECTION (MISSION: REDUCE E-WASTE) */}
      {(viewMode === "all" || viewMode === "about") && (
        <section id="about-us-section" className="bg-slate-900 text-white rounded-[2.5rem] py-12 px-6 md:p-12 max-w-6xl mx-auto shadow-2xl relative overflow-hidden border border-slate-850">
          {/* Abstract design vector floating */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/25 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-semibold">
                <Leaf size={14} />
                <span>Global E-Waste Mission</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Combating the electronic waste crisis, one trade-in at a time.
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every year, millions of electronic devices end up in uncertified open landfills leaking hazardous mercury, lead, and cadmium into precious ground sources. At Phone Buy Back, our primary organizational mission is supporting the circular bio-economy. 
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                By collecting used laptops, phones, and tablets, we diagnose parts for systematic refurbishing, data protection re-use, and eco-certified raw material recycling, keeping technology out of waste piles permanently.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-2xl">
                <span className="text-2xl font-black text-emerald-400 block">100% Secure</span>
                <p className="text-[11px] text-slate-400 mt-1">Certified permanent cryptographic data wiping is executed before any refurbishing cycles.</p>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-2xl">
                <span className="text-2xl font-black text-emerald-400 block">Eco Audit</span>
                <p className="text-[11px] text-slate-400 mt-1">Receive a transparent carbon contribution certificate demonstrating prevented carbon emissions.</p>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-2xl">
                <span className="text-2xl font-black text-blue-400 block">340 Tonnes</span>
                <p className="text-[11px] text-slate-400 mt-1">Cumulative toxic electronic heavy metal debris diverted from landfills since program launch.</p>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-2xl">
                <span className="text-2xl font-black text-blue-400 block">Instant liquid</span>
                <p className="text-[11px] text-slate-400 mt-1">Get immediate spot payout cash or secure high liquid credit limits for immediate upgrades.</p>
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
