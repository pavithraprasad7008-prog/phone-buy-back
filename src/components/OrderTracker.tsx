import React from "react";
import { motion } from "motion/react";
import { Booking } from "../types";
import { Check, ShieldCheck, Clock, HelpCircle, Phone, ArrowUpRight, CheckCircle, ShieldAlert, Sparkles } from "lucide-react";

interface OrderTrackerProps {
  booking: Booking;
  onChangeStatus?: (newStatus: Booking["status"]) => void;
  onPlaceAnother: () => void;
}

export default function OrderTracker({ booking, onChangeStatus, onPlaceAnother }: OrderTrackerProps) {
  // Current active stepper index based on business status definition
  const getStatusIndex = (status: Booking["status"]): number => {
    switch (status) {
      case "scheduled":
        return 0;
      case "verification-in-progress":
        return 1;
      case "inspected":
        return 2;
      case "payment-disbursed":
        return 3;
      case "cancelled":
        return -1;
      default:
        return 0;
    }
  };

  const statusIdx = getStatusIndex(booking.status);

  // Stepper list items: label, title, long dynamic description
  const trackerSteps = [
    {
      title: "Hub Courier Dispatched",
      description: "Our certified hardware executive is assigned and on route with our security transit envelope.",
      statusLabel: "scheduled" as Booking["status"]
    },
    {
      title: "Device Verification In Progress",
      description: "Executive is inspecting physical screen layers, motherboards, sensors and camera sensors.",
      statusLabel: "verification-in-progress" as Booking["status"]
    },
    {
      title: "Diagnostic Inspections Approved",
      description: "Device certified against the diagnosed parameters. Clean e-waste data destruction initiated.",
      statusLabel: "inspected" as Booking["status"]
    },
    {
      title: "Instant Payment Disbursed",
      description: `Payment sent via the selected gateway (${booking.paymentMethod.toUpperCase()}). Liquid cash credited.`,
      statusLabel: "payment-disbursed" as Booking["status"]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Order Ticket Info Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-100/50 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest block">
                  Booking Receipt
                </span>
                <h3 className="text-base font-extrabold text-slate-900">
                  {booking.id}
                </h3>
              </div>
              
              {/* Dynamic Status Badges */}
              <span
                className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                  booking.status === "payment-disbursed"
                    ? "bg-emerald-100 text-emerald-800"
                    : booking.status === "cancelled"
                    ? "bg-rose-100 text-rose-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {booking.status.replace("-", " ")}
              </span>
            </div>

            {/* Device Info */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Sold Device</span>
              <h4 className="font-extrabold text-slate-800 text-sm leading-tight">
                {booking.deviceBrand} {booking.deviceModel}
              </h4>
              <p className="text-xs text-slate-500 font-medium">
                {booking.deviceVariant} • {booking.deviceCondition.toUpperCase()} Condition
              </p>
            </div>

            {/* Locked payout Amount */}
            <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between border border-slate-100">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">
                  Locked Payout Value
                </span>
                <span className="text-2xl font-extrabold text-slate-900">
                  ₹{booking.finalQuote.toLocaleString("en-IN")}
                </span>
              </div>
              <span className="text-[10px] bg-slate-200/60 font-semibold px-2 py-0.5 rounded-md text-slate-600 uppercase">
                Tax-Free
              </span>
            </div>

            {/* Address & date details */}
            <div className="space-y-3.5 pt-2 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock size={16} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Date & Slot</p>
                  <p className="text-slate-500">{booking.pickupDate} ({booking.pickupTime})</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Check size={16} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Pickup Address</p>
                  <p className="text-slate-500 leading-normal">{booking.address}, {booking.city}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone size={16} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Contact Person</p>
                  <p className="text-slate-500">{booking.customerName} • {booking.customerPhone}</p>
                </div>
              </div>
            </div>

            {/* Action panel */}
            <div className="pt-2 border-t border-slate-100">
              <button
                onClick={onPlaceAnother}
                id="btn-place-another"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition cursor-pointer active:scale-[0.98]"
              >
                Calculate Another Device
              </button>
            </div>
          </div>

          {/* Interactive Simulation Dashboard: lets them trigger status adjustments immediately to view visual outcomes */}
          {onChangeStatus && (
            <div className="bg-blue-50/40 border border-blue-100/80 rounded-3xl p-5 space-y-4 shadow-sm">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-blue-600 animate-pulse" />
                <h4 className="text-xs font-black uppercase text-blue-900 tracking-wider">
                  Pickup Simulator Control Panel
                </h4>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                As a developer or reviewer, you don't have to wait! Click these simulation triggers to view the flow of our responsive doorstep payment status UI:
              </p>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onChangeStatus("scheduled")}
                  className={`py-2 px-2.5 text-[10px] rounded-lg font-bold border transition ${
                    booking.status === "scheduled"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                  }`}
                >
                  🚚 Set Dispatch
                </button>
                <button
                  type="button"
                  onClick={() => onChangeStatus("verification-in-progress")}
                  className={`py-2 px-2.5 text-[10px] rounded-lg font-bold border transition ${
                    booking.status === "verification-in-progress"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                  }`}
                >
                  🔍 Set Verification
                </button>
                <button
                  type="button"
                  onClick={() => onChangeStatus("inspected")}
                  className={`py-2 px-2.5 text-[10px] rounded-lg font-bold border transition ${
                    booking.status === "inspected"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                  }`}
                >
                  ✓ Approve Inspection
                </button>
                <button
                  type="button"
                  onClick={() => onChangeStatus("payment-disbursed")}
                  className={`py-2 px-2.5 text-[10px] rounded-lg font-bold border transition ${
                    booking.status === "payment-disbursed"
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                  }`}
                >
                  💰 Disburse Payment
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: High Performance Vertical Progression Stepper */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-xl shadow-slate-100/50">
          <h3 className="text-lg font-extrabold text-slate-900 pb-4 border-b border-slate-100 mb-6">
            Real-Time Doorstep Handover Progress
          </h3>

          <div className="space-y-8 relative">
            {/* Draw a connecting vertical progress line */}
            <div className="absolute left-4.5 top-2.5 bottom-2.5 w-0.5 bg-slate-100 z-0" />

            {/* Dynamic line width for progress index */}
            <div
              className="absolute left-4.5 top-2.5 w-0.5 bg-blue-600 z-0 transition-all duration-700"
              style={{
                height: `${statusIdx <= 0 ? 0 : statusIdx === 1 ? "33%" : statusIdx === 2 ? "66%" : "100%"}`
              }}
            />

            {trackerSteps.map((stepItem, index) => {
              const isCompleted = statusIdx > index;
              const isCurrent = statusIdx === index;
              const isPending = statusIdx < index;

              return (
                <div key={index} className="flex gap-4 items-start relative z-10 transition">
                  {/* Status Ring / Icon */}
                  <div
                    className={`w-9.5 h-9.5 rounded-full flex items-center justify-center border-2 transition-all duration-500 shrink-0 ${
                      isCompleted
                        ? "bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10"
                        : isCurrent
                        ? "bg-white border-blue-600 text-blue-600 ring-4 ring-blue-50 shadow-md"
                        : "bg-white border-slate-200 text-slate-400"
                    }`}
                  >
                    {isCompleted ? (
                      <Check size={16} />
                    ) : (
                      <span className="text-xs font-extrabold">{index + 1}</span>
                    )}
                  </div>

                  {/* Step Description details */}
                  <div className="space-y-1">
                    <h4
                      className={`text-sm font-extrabold transition-colors duration-300 ${
                        isCompleted
                          ? "text-emerald-700"
                          : isCurrent
                          ? "text-blue-700"
                          : "text-slate-400"
                      }`}
                    >
                      {stepItem.title}
                    </h4>
                    <p
                      className={`text-xs leading-relaxed transition-colors duration-300 ${
                        isCurrent ? "text-slate-700" : "text-slate-400 font-medium"
                      }`}
                    >
                      {stepItem.description}
                    </p>

                    {/* Show a cool customized alert if the step is currently current and is verification-in-progress */}
                    {isCurrent && booking.status === "verification-in-progress" && (
                      <div className="mt-2 text-[11px] bg-amber-50 border border-amber-100 rounded-xl p-2.5 text-amber-800 font-semibold">
                        🛠️ Executive is currently running hardware diagnostics on your motherboard & screen. Keep the lock PIN passcode ready.
                      </div>
                    )}

                    {/* Highlighted Payout details if step is currently active or completed */}
                    {index === 3 && (isCompleted || isCurrent) && (
                      <div className="mt-3 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="text-emerald-600" size={16} />
                          <span className="text-xs font-bold text-emerald-900 uppercase">Payout Successful</span>
                        </div>
                        <p className="text-[11px] text-emerald-800">
                          Funds successfully sent via instant network gateway to your {booking.paymentMethod.toUpperCase()} address. Receipt ID reference: <span className="font-extrabold underline">TXN_PBB_7749B09X</span>.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
