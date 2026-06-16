import React, { useState } from "react";
import { motion } from "motion/react";
import { Booking, DeviceModel, CategoryId } from "../types";
import { BRANDS, CATEGORIES } from "../data/devices";
import { Trash2, Edit2, Plus, TrendingUp, DollarSign, ShieldAlert, Check, RefreshCw, FolderPlus } from "lucide-react";

interface AdminPanelProps {
  bookings: Booking[];
  devices: DeviceModel[];
  onUpdateBookingStatus: (bookingId: string, status: Booking["status"]) => void;
  onDeleteBooking: (bookingId: string) => void;
  onUpdateDevicePrice: (deviceId: string, newPrice: number) => void;
  onAddDevice: (newDevice: Omit<DeviceModel, "id">) => void;
}

export default function AdminPanel({
  bookings,
  devices,
  onUpdateBookingStatus,
  onDeleteBooking,
  onUpdateDevicePrice,
  onAddDevice
}: AdminPanelProps) {
  
  // Tab states: orders vs devices
  const [activeTab, setActiveTab] = useState<"orders" | "devices">("orders");

  // Local device creator form states
  const [newModelName, setNewModelName] = useState("");
  const [newBrandId, setNewBrandId] = useState(BRANDS[0].id);
  const [newCategoryId, setNewCategoryId] = useState<CategoryId>("mobile");
  const [newBasePrice, setNewBasePrice] = useState("");
  const [newReleaseYear, setNewReleaseYear] = useState(new Date().getFullYear().toString());

  // Local warning message
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Quick statistics
  const totalVolume = bookings.reduce((sum, b) => sum + b.finalQuote, 0);
  const pendingCollectionsCount = bookings.filter((b) => b.status === "scheduled" || b.status === "verification-in-progress").length;
  const disbursedCount = bookings.filter((b) => b.status === "payment-disbursed").length;

  // Add continuous product form submit handler
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!newModelName.trim()) {
      setErrorMsg("Please enter a correct model name.");
      return;
    }
    const parsedPrice = parseFloat(newBasePrice);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setErrorMsg("Please enter a valid base price.");
      return;
    }

    onAddDevice({
      name: newModelName.trim(),
      brandId: newBrandId,
      categoryId: newCategoryId,
      basePrice: parsedPrice,
      releasedYear: parseInt(newReleaseYear) || 2024
    });

    setSuccessMsg(`Device model "${newModelName}" added to active pricing engine successfully!`);
    setNewModelName("");
    setNewBasePrice("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Admin header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Administrative Control Hub
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Revalue Corporate Buyback Operations, Pricing Engines, and Doorstep Dispatchers.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="inline-flex bg-slate-100 p-1 rounded-xl shrink-0 h-11">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "orders" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-850"
            }`}
          >
            Booked Order Tickets
          </button>
          <button
            onClick={() => setActiveTab("devices")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "devices" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-840"
            }`}
          >
            Catalog & Base Rates
          </button>
        </div>
      </div>

      {/* Corporate Metrics Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/40">
          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest block">Active Bookings</span>
          <span className="text-2xl font-black text-slate-900 mt-1 block">{bookings.length}</span>
          <span className="text-xs text-slate-500 mt-1 block">Cumulative tickets placed</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/40">
          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest block font-sans">Payout Valuation</span>
          <span className="text-2xl font-black text-blue-600 mt-1 block">₹{totalVolume.toLocaleString("en-IN")}</span>
          <span className="text-xs text-slate-500 mt-1 block">Total cash allocation pipeline</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/40">
          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest block">Inspected & Paid</span>
          <span className="text-2xl font-black text-emerald-600 mt-1 block">{disbursedCount}</span>
          <span className="text-xs text-slate-500 mt-1 block">Completed checkout payouts</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/40">
          <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest block">Awaiting Dispatch</span>
          <span className="text-2xl font-black text-amber-500 mt-1 block">{pendingCollectionsCount}</span>
          <span className="text-xs text-slate-500 mt-1 block">Awaiting physical verification</span>
        </div>
      </div>

      {/* MAIN TAB SWITCH CONTENT */}
      {activeTab === "orders" ? (
        <div className="bg-white border border-slate-100 shadow-2xl rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-slate-150 flex items-center justify-between">
            <h3 className="font-extrabold text-slate-800 text-sm">
              Live Customer Payout Tickets
            </h3>
            <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold">
              {bookings.length} Registered Records
            </span>
          </div>

          {bookings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-slate-700 text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 text-left font-bold uppercase border-b border-slate-100">
                    <th className="p-4">Ticket / Customer</th>
                    <th className="p-4">Device description</th>
                    <th className="p-4">Pickup Date & Slot</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Method details</th>
                    <th className="p-4">Status & Dispatch</th>
                    <th className="p-4 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-slate-50/50 transition">
                      {/* Ticket Customer */}
                      <td className="p-4 space-y-1">
                        <p className="font-extrabold text-slate-900">{booking.id}</p>
                        <p className="text-slate-800">{booking.customerName}</p>
                        <p className="text-slate-400 text-[10px]">{booking.customerPhone}</p>
                      </td>

                      {/* Device name */}
                      <td className="p-4 space-y-1">
                        <p className="font-bold text-slate-800">
                          {booking.deviceBrand} {booking.deviceModel}
                        </p>
                        <p className="text-slate-400 text-[10px]">
                          {booking.deviceVariant} • {booking.deviceCondition.toUpperCase()}
                        </p>
                      </td>

                      {/* Pickup date & slot */}
                      <td className="p-4 space-y-1">
                        <p className="text-slate-800 font-bold">{booking.pickupDate}</p>
                        <p className="text-slate-400 text-[10px]">{booking.pickupTime}</p>
                        <p className="text-slate-400 text-[10px] font-semibold">{booking.address}, {booking.city}</p>
                      </td>

                      {/* Final Price Quote */}
                      <td className="p-4">
                        <span className="font-extrabold text-slate-900 text-sm">
                          ₹{booking.finalQuote.toLocaleString("en-IN")}
                        </span>
                      </td>

                      {/* Payment method */}
                      <td className="p-4 space-y-1">
                        <span className="bg-slate-100 text-slate-800 font-bold px-2 py-0.5 rounded text-[10px] capitalize">
                          {booking.paymentMethod}
                        </span>
                        <p className="text-slate-400 text-[10px] mt-1 max-w-[150px] truncate leading-tight">
                          {booking.paymentDetails}
                        </p>
                      </td>

                      {/* Action transition dispatcher dropdown state updates */}
                      <td className="p-4">
                        <select
                          value={booking.status}
                          onChange={(e) => onUpdateBookingStatus(booking.id, e.target.value as Booking["status"])}
                          className="bg-slate-50 text-[11px] font-bold border border-slate-200 text-slate-800 rounded-lg p-1.5 focus:outline-none cursor-pointer"
                        >
                          <option value="scheduled">🚚 Scheduled</option>
                          <option value="verification-in-progress">🔎 Verification In Progress</option>
                          <option value="inspected">✓ Inspected Approved</option>
                          <option value="payment-disbursed">💰 Payment Disbursed</option>
                          <option value="cancelled">💀 Cancelled</option>
                        </select>
                      </td>

                      {/* Delete option */}
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            if (confirm(`Delete ticket listing ${booking.id} permanently?`)) {
                              onDeleteBooking(booking.id);
                            }
                          }}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded-md transition"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16 px-4 space-y-3">
              <span className="text-4xl">📭</span>
              <p className="text-slate-500 font-bold text-sm">No bookings have been filed yet</p>
              <p className="text-slate-400 text-xs max-w-sm mx-auto">
                Go to the instant quote pipeline page dynamically and complete a mock checkout sequence to trace details here.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* DEVICE CATALOG RATE EDITOR */}
          <div className="lg:col-span-8 bg-white border border-slate-100 shadow-xl rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-slate-150 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-800 text-sm">
                Active Catalog Device Pricing
              </h3>
              <span className="text-xs text-slate-400 font-semibold">
                Set baseline valuation rate values
              </span>
            </div>

            <div className="overflow-y-auto max-h-[600px] text-xs">
              <div className="grid grid-cols-1 divide-y divide-slate-100">
                {devices.map((device) => {
                  return (
                    <div key={device.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition">
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider">
                          {device.categoryId}
                        </span>
                        <h4 className="font-black text-slate-900 text-sm">
                          {device.name}
                        </h4>
                        <p className="text-slate-400">
                          Released: {device.releasedYear}
                        </p>
                      </div>

                      {/* Fast price correction inputs */}
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 font-bold block">Base (₹):</span>
                        <input
                          type="number"
                          value={device.basePrice}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            if (!isNaN(val)) onUpdateDevicePrice(device.id, val);
                          }}
                          className="w-28 px-2 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-lg text-right focus:outline-none focus:border-blue-400"
                        />
                        <span className="text-xs bg-emerald-50 text-emerald-800 px-2 py-1.5 rounded-lg font-bold">
                          Live Auto-Calc
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ADD NEW PRODUCT FORM */}
          <div className="lg:col-span-4 bg-white border border-slate-100 shadow-xl rounded-3xl p-6 space-y-6">
            <div className="space-y-1">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5 text-blue-800">
                <FolderPlus size={18} />
                Add Device To Pricing Engine
              </h3>
              <p className="text-xs text-slate-500">
                Introduce a new model so that customers can instantly value, quote, and schedule doorstep pickups for it.
              </p>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 text-xs font-semibold text-slate-700">
              {/* Messages feedback */}
              {errorMsg && (
                <div className="bg-rose-50 text-rose-800 border border-rose-100 p-2.5 rounded-xl text-[11px]">
                  ⚠️ {errorMsg}
                </div>
              )}
              {successMsg && (
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 p-2.5 rounded-xl text-[11px]">
                  ✓ {successMsg}
                </div>
              )}

              {/* Model Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Model Title Name</label>
                <input
                  type="text"
                  required
                  value={newModelName}
                  onChange={(e) => setNewModelName(e.target.value)}
                  placeholder="e.g. Galaxy Z Fold 6"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none rounded-xl"
                />
              </div>

              {/* Catalog Category selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Appraisal Category</label>
                <select
                  value={newCategoryId}
                  onChange={(e) => setNewCategoryId(e.target.value as CategoryId)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none rounded-xl cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brand Association */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Brand Manufacturer</label>
                <select
                  value={newBrandId}
                  onChange={(e) => setNewBrandId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none rounded-xl cursor-pointer"
                >
                  {BRANDS.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name} ({brand.categoryId})
                    </option>
                  ))}
                </select>
              </div>

              {/* Base Price */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Base Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newBasePrice}
                    onChange={(e) => setNewBasePrice(e.target.value)}
                    placeholder="e.g. 54000"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none rounded-xl text-right"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Release Year</label>
                  <input
                    type="number"
                    required
                    value={newReleaseYear}
                    onChange={(e) => setNewReleaseYear(e.target.value)}
                    placeholder="e.g. 2024"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none rounded-xl"
                  />
                </div>
              </div>

              {/* Save Trigger */}
              <button
                type="submit"
                id="btn-admin-add-device"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition cursor-pointer active:scale-[0.98] flex items-center justify-center gap-1.5"
              >
                <Plus size={14} />
                Publish Model To Base
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
