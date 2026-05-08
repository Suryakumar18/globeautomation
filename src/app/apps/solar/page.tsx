"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Zap,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Leaf,
  ThermometerSun,
  Cloud,
  CloudRain,
  CloudSun,
  BarChart3,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Clock,
  MapPin,
  ChevronDown,
  Eye,
  Gauge,
  BatteryCharging,
  IndianRupee,
  Calendar,
} from "lucide-react";

/* ─── Sample Solar Installation Data ─── */
const installations = [
  {
    id: "SOL-001",
    name: "KPR Textiles Rooftop",
    location: "Coimbatore HQ",
    capacity: 50,
    panels: 120,
    type: "Monocrystalline 440W",
    installed: "2023-01-15",
    client: "KPR Textiles",
    inverter: "50kW String Inverter",
    status: "optimal",
    todayGen: 228.5,
    monthGen: 6450,
    efficiency: 94.2,
    peakPower: 47.8,
    co2Saved: 4.82,
    revenue: 45150,
  },
  {
    id: "SOL-002",
    name: "Villa Project RS Puram",
    location: "Coimbatore",
    capacity: 10,
    panels: 24,
    type: "Monocrystalline 440W",
    installed: "2023-06-01",
    client: "Residential Complex",
    inverter: "10kW Hybrid Inverter",
    status: "optimal",
    todayGen: 44.2,
    monthGen: 1280,
    efficiency: 91.8,
    peakPower: 9.6,
    co2Saved: 0.96,
    revenue: 8960,
  },
  {
    id: "SOL-003",
    name: "City Hospital Solar",
    location: "Coimbatore HQ",
    capacity: 100,
    panels: 240,
    type: "Bifacial 540W",
    installed: "2022-08-20",
    client: "City Hospital",
    inverter: "100kW Central Inverter",
    status: "optimal",
    todayGen: 468.3,
    monthGen: 13200,
    efficiency: 96.1,
    peakPower: 98.2,
    co2Saved: 9.9,
    revenue: 92400,
  },
  {
    id: "SOL-004",
    name: "SIDCO Factory Roof",
    location: "SIDCO Industrial",
    capacity: 75,
    panels: 180,
    type: "Polycrystalline 415W",
    installed: "2022-03-10",
    client: "SIDCO Factory",
    inverter: "75kW String Inverter",
    status: "degraded",
    todayGen: 298.1,
    monthGen: 8900,
    efficiency: 82.5,
    peakPower: 68.4,
    co2Saved: 6.67,
    revenue: 62300,
  },
  {
    id: "SOL-005",
    name: "CDE Electronics",
    location: "Annur Branch",
    capacity: 25,
    panels: 60,
    type: "Monocrystalline 440W",
    installed: "2023-09-05",
    client: "CDE Electronics",
    inverter: "25kW Hybrid Inverter",
    status: "optimal",
    todayGen: 112.8,
    monthGen: 3250,
    efficiency: 93.5,
    peakPower: 24.1,
    co2Saved: 2.44,
    revenue: 22750,
  },
  {
    id: "SOL-006",
    name: "Apartment Complex",
    location: "Annur Branch",
    capacity: 15,
    panels: 36,
    type: "Monocrystalline 440W",
    installed: "2024-01-20",
    client: "Apartment Complex",
    inverter: "15kW String Inverter",
    status: "maintenance",
    todayGen: 0,
    monthGen: 1800,
    efficiency: 0,
    peakPower: 0,
    co2Saved: 1.35,
    revenue: 12600,
  },
];

/* Hourly generation data for today */
const hourlyData = [
  { hour: "6AM", gen: 2.1, irradiance: 120 },
  { hour: "7AM", gen: 18.5, irradiance: 320 },
  { hour: "8AM", gen: 52.3, irradiance: 540 },
  { hour: "9AM", gen: 98.7, irradiance: 720 },
  { hour: "10AM", gen: 142.1, irradiance: 880 },
  { hour: "11AM", gen: 178.4, irradiance: 960 },
  { hour: "12PM", gen: 195.2, irradiance: 1020 },
  { hour: "1PM", gen: 192.8, irradiance: 1000 },
  { hour: "2PM", gen: 175.6, irradiance: 940 },
  { hour: "3PM", gen: 148.3, irradiance: 820 },
  { hour: "4PM", gen: 98.2, irradiance: 620 },
  { hour: "5PM", gen: 42.5, irradiance: 340 },
  { hour: "6PM", gen: 8.3, irradiance: 140 },
];

/* Monthly generation data - last 12 months */
const monthlyData = [
  { month: "Jun", gen: 32450, target: 34000, savings: 227150 },
  { month: "Jul", gen: 28900, target: 34000, savings: 202300 },
  { month: "Aug", gen: 26200, target: 34000, savings: 183400 },
  { month: "Sep", gen: 30100, target: 34000, savings: 210700 },
  { month: "Oct", gen: 33800, target: 34000, savings: 236600 },
  { month: "Nov", gen: 34200, target: 34000, savings: 239400 },
  { month: "Dec", gen: 31500, target: 34000, savings: 220500 },
  { month: "Jan", gen: 33100, target: 34000, savings: 231700 },
  { month: "Feb", gen: 34500, target: 34000, savings: 241500 },
  { month: "Mar", gen: 35200, target: 34000, savings: 246400 },
  { month: "Apr", gen: 36100, target: 34000, savings: 252700 },
  { month: "May", gen: 34880, target: 34000, savings: 244160 },
];

const alerts = [
  { type: "warning", message: "SOL-006 under scheduled maintenance — panels being cleaned", time: "30 min ago" },
  { type: "info", message: "SOL-003 hit new daily record: 468.3 kWh generated", time: "1 hr ago" },
  { type: "warning", message: "SOL-004 efficiency dropped to 82.5% — inverter inspection recommended", time: "3 hrs ago" },
  { type: "info", message: "Total fleet crossed 25 MWh milestone this month", time: "5 hrs ago" },
  { type: "info", message: "Monthly savings report generated — Rs. 2,44,160 saved", time: "1 day ago" },
];

const weatherForecast = [
  { day: "Today", icon: Sun, temp: 34, condition: "Sunny", genForecast: 98 },
  { day: "Tomorrow", icon: CloudSun, temp: 32, condition: "Partly Cloudy", genForecast: 85 },
  { day: "Fri", icon: Sun, temp: 35, condition: "Sunny", genForecast: 100 },
  { day: "Sat", icon: CloudRain, temp: 29, condition: "Rainy", genForecast: 45 },
  { day: "Sun", icon: Cloud, temp: 30, condition: "Cloudy", genForecast: 60 },
];

/* ─── Animated Gauge Component ─── */
function SolarGauge({ value, max, label, unit, color }: { value: number; max: number; label: string; unit: string; color: string }) {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[130px] h-[130px]">
        <svg width={130} height={130} className="-rotate-90">
          <circle cx={65} cy={65} r={radius} fill="none" stroke="currentColor" strokeWidth={10} className="text-neutral-200 dark:text-white/10" />
          <motion.circle
            cx={65} cy={65} r={radius} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-neutral-900 dark:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {value.toLocaleString()}
          </motion.span>
          <span className="text-xs text-neutral-500">{unit}</span>
        </div>
      </div>
      <span className="mt-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">{label}</span>
    </div>
  );
}

/* ─── Panel Performance Grid ─── */
function PanelGrid({ panels, efficiency }: { panels: number; efficiency: number }) {
  const rows = Math.ceil(panels / 12);
  const displayPanels = Math.min(panels, 48); // Show max 48 for visual
  const cols = Math.min(panels, 12);

  return (
    <div className="flex flex-col gap-1">
      {Array.from({ length: Math.min(rows, 4) }).map((_, row) => (
        <div key={row} className="flex gap-1">
          {Array.from({ length: cols }).map((_, col) => {
            const idx = row * cols + col;
            if (idx >= displayPanels) return null;
            const isActive = Math.random() > (1 - efficiency / 100);
            return (
              <motion.div
                key={col}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.02, duration: 0.3 }}
                className={`w-3 h-5 rounded-sm ${isActive ? "bg-yellow-400 dark:bg-yellow-500" : "bg-neutral-300 dark:bg-white/20"}`}
              />
            );
          })}
        </div>
      ))}
      {panels > 48 && (
        <span className="text-xs text-neutral-400 mt-1">+{panels - 48} more panels</span>
      )}
    </div>
  );
}

export default function SolarDashboard() {
  const [selectedSite, setSelectedSite] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<"today" | "month" | "year">("today");

  const totalCapacity = installations.reduce((s, i) => s + i.capacity, 0);
  const totalTodayGen = installations.reduce((s, i) => s + i.todayGen, 0);
  const totalMonthGen = installations.reduce((s, i) => s + i.monthGen, 0);
  const avgEfficiency = installations.filter(i => i.status !== "maintenance").reduce((s, i) => s + i.efficiency, 0) / installations.filter(i => i.status !== "maintenance").length;
  const totalCO2 = installations.reduce((s, i) => s + i.co2Saved, 0);
  const totalRevenue = installations.reduce((s, i) => s + i.revenue, 0);
  const optimalCount = installations.filter(i => i.status === "optimal").length;
  const maxHourlyGen = Math.max(...hourlyData.map(h => h.gen));
  const maxMonthlyGen = Math.max(...monthlyData.map(m => m.gen));

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-br from-yellow-500/10 via-orange-500/5 to-transparent dark:from-yellow-500/5 dark:via-orange-500/[0.02] border-b border-neutral-200/60 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                  <Sun className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                    Solar Performance Dashboard
                  </h1>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Real-time monitoring across {installations.length} installations
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-xs text-neutral-500 bg-white dark:bg-white/5 rounded-lg px-3 py-2 border border-neutral-200/60 dark:border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Live Monitoring
              </div>
              <div className="flex bg-white dark:bg-white/5 rounded-lg border border-neutral-200/60 dark:border-white/10 p-0.5">
                {(["today", "month", "year"] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      timeRange === range
                        ? "bg-yellow-500 text-white shadow-sm"
                        : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                    }`}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Today's Generation",
              value: `${totalTodayGen.toFixed(1)} kWh`,
              change: "+12.3%",
              up: true,
              icon: Zap,
              color: "text-yellow-500",
              bg: "bg-yellow-500/10",
            },
            {
              label: "Monthly Generation",
              value: `${(totalMonthGen / 1000).toFixed(1)} MWh`,
              change: "+8.7%",
              up: true,
              icon: BarChart3,
              color: "text-blue-500",
              bg: "bg-blue-500/10",
            },
            {
              label: "Monthly Savings",
              value: `Rs. ${(totalRevenue / 1000).toFixed(0)}K`,
              change: "+15.2%",
              up: true,
              icon: IndianRupee,
              color: "text-green-500",
              bg: "bg-green-500/10",
            },
            {
              label: "CO2 Offset",
              value: `${totalCO2.toFixed(1)} Tons`,
              change: "+9.1%",
              up: true,
              icon: Leaf,
              color: "text-emerald-500",
              bg: "bg-emerald-500/10",
            },
          ].map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-white/[0.03] rounded-2xl p-5 border border-neutral-200/60 dark:border-white/[0.06] hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${kpi.up ? "text-green-500" : "text-red-500"}`}>
                  {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {kpi.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white">{kpi.value}</p>
              <p className="text-xs text-neutral-500 mt-1">{kpi.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Live Generation Chart + Gauges */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Hourly Generation Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white dark:bg-white/[0.03] rounded-2xl p-6 border border-neutral-200/60 dark:border-white/[0.06]"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Today&apos;s Generation</h3>
                <p className="text-sm text-neutral-500">Hourly power output across all sites</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-yellow-500">{totalTodayGen.toFixed(0)} kWh</p>
                <p className="text-xs text-neutral-500">Peak: 195.2 kWh at 12PM</p>
              </div>
            </div>

            <div className="flex items-end gap-2 h-48">
              {hourlyData.map((h, i) => {
                const height = (h.gen / maxHourlyGen) * 100;
                const isPeak = h.gen === maxHourlyGen;
                return (
                  <div key={h.hour} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] text-neutral-400 font-medium">{h.gen > 0 ? `${h.gen.toFixed(0)}` : ""}</span>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.6, ease: "easeOut" }}
                      className={`w-full rounded-t-lg min-h-[4px] ${
                        isPeak
                          ? "bg-gradient-to-t from-orange-500 to-yellow-400 shadow-lg shadow-yellow-500/20"
                          : h.gen > 100
                          ? "bg-gradient-to-t from-yellow-500/80 to-yellow-400/60"
                          : "bg-gradient-to-t from-yellow-400/40 to-yellow-300/30"
                      }`}
                    />
                    <span className="text-[10px] text-neutral-400 mt-1">{h.hour}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* System Gauges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-white/[0.03] rounded-2xl p-6 border border-neutral-200/60 dark:border-white/[0.06]"
          >
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-6">System Overview</h3>
            <div className="grid grid-cols-2 gap-6">
              <SolarGauge value={Math.round(avgEfficiency)} max={100} label="Efficiency" unit="%" color="#f59e0b" />
              <SolarGauge value={optimalCount} max={installations.length} label="Optimal Sites" unit={`/ ${installations.length}`} color="#22c55e" />
              <SolarGauge value={totalCapacity} max={300} label="Total Capacity" unit="kWp" color="#3b82f6" />
              <SolarGauge value={Math.round(totalCO2)} max={30} label="CO2 Saved" unit="Tons" color="#10b981" />
            </div>
          </motion.div>
        </div>

        {/* Monthly Trend + Weather */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Monthly Generation Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2 bg-white dark:bg-white/[0.03] rounded-2xl p-6 border border-neutral-200/60 dark:border-white/[0.06]"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Monthly Generation Trend</h3>
                <p className="text-sm text-neutral-500">kWh generated vs target (34,000 kWh)</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-yellow-500" /> Generated</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-neutral-300 dark:bg-white/20" /> Target</span>
              </div>
            </div>

            <div className="flex items-end gap-3 h-48">
              {monthlyData.map((m, i) => {
                const genH = (m.gen / (maxMonthlyGen * 1.1)) * 100;
                const targetH = (m.target / (maxMonthlyGen * 1.1)) * 100;
                const hitTarget = m.gen >= m.target;
                return (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] text-neutral-400 font-medium">{(m.gen / 1000).toFixed(1)}k</span>
                    <div className="relative w-full">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${genH}%` }}
                        transition={{ delay: 0.6 + i * 0.05, duration: 0.6 }}
                        className={`w-full rounded-t-lg min-h-[4px] ${
                          hitTarget
                            ? "bg-gradient-to-t from-yellow-500 to-yellow-400"
                            : "bg-gradient-to-t from-orange-400/60 to-yellow-400/40"
                        }`}
                        style={{ position: "absolute", bottom: 0 }}
                      />
                      <div
                        className="absolute w-full border-t-2 border-dashed border-neutral-300 dark:border-white/20"
                        style={{ bottom: `${targetH}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-neutral-400 mt-1">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Weather Forecast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white dark:bg-white/[0.03] rounded-2xl p-6 border border-neutral-200/60 dark:border-white/[0.06]"
          >
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">Weather Forecast</h3>
            <p className="text-xs text-neutral-500 mb-4">Generation impact prediction</p>
            <div className="space-y-3">
              {weatherForecast.map((w, i) => (
                <motion.div
                  key={w.day}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-white/5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <w.icon className={`w-5 h-5 ${
                      w.condition === "Sunny" ? "text-yellow-500" :
                      w.condition === "Partly Cloudy" ? "text-orange-400" :
                      w.condition === "Rainy" ? "text-blue-400" : "text-neutral-400"
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-neutral-900 dark:text-white">{w.day}</p>
                      <p className="text-xs text-neutral-500">{w.temp}C - {w.condition}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <div className="w-16 h-1.5 bg-neutral-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${w.genForecast}%` }}
                          transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                          className={`h-full rounded-full ${
                            w.genForecast >= 90 ? "bg-green-500" :
                            w.genForecast >= 70 ? "bg-yellow-500" :
                            w.genForecast >= 50 ? "bg-orange-500" : "bg-red-400"
                          }`}
                        />
                      </div>
                      <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 w-8 text-right">
                        {w.genForecast}%
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Installation Cards + Alerts */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Installation List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Solar Installations</h3>
              <span className="text-xs text-neutral-500">{installations.length} sites monitored</span>
            </div>
            <div className="space-y-3">
              {installations.map((site, i) => (
                <motion.div
                  key={site.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                >
                  <button
                    onClick={() => setSelectedSite(selectedSite === site.id ? null : site.id)}
                    className="w-full text-left"
                  >
                    <div className={`bg-white dark:bg-white/[0.03] rounded-2xl p-5 border transition-all ${
                      selectedSite === site.id
                        ? "border-yellow-500/50 shadow-lg shadow-yellow-500/5"
                        : "border-neutral-200/60 dark:border-white/[0.06] hover:border-yellow-500/30 hover:shadow-md"
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            site.status === "optimal" ? "bg-green-500/10" :
                            site.status === "degraded" ? "bg-orange-500/10" : "bg-neutral-200 dark:bg-white/10"
                          }`}>
                            <Sun className={`w-6 h-6 ${
                              site.status === "optimal" ? "text-green-500" :
                              site.status === "degraded" ? "text-orange-500" : "text-neutral-400"
                            }`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-neutral-900 dark:text-white">{site.name}</h4>
                              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                site.status === "optimal" ? "bg-green-500/10 text-green-600 dark:text-green-400" :
                                site.status === "degraded" ? "bg-orange-500/10 text-orange-600 dark:text-orange-400" :
                                "bg-neutral-200 dark:bg-white/10 text-neutral-500"
                              }`}>{site.status}</span>
                            </div>
                            <div className="flex items-center gap-3 mt-0.5">
                              <span className="text-xs text-neutral-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3" />{site.location}
                              </span>
                              <span className="text-xs text-neutral-500">{site.capacity} kWp</span>
                              <span className="text-xs text-neutral-500">{site.panels} panels</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="hidden sm:block text-right">
                            <p className="text-lg font-bold text-neutral-900 dark:text-white">{site.todayGen} kWh</p>
                            <p className="text-xs text-neutral-500">Today</p>
                          </div>
                          <div className="hidden sm:block text-right">
                            <p className="text-lg font-bold text-yellow-500">{site.efficiency}%</p>
                            <p className="text-xs text-neutral-500">Efficiency</p>
                          </div>
                          <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform ${selectedSite === site.id ? "rotate-180" : ""}`} />
                        </div>
                      </div>

                      {/* Expanded details */}
                      <AnimatePresence>
                        {selectedSite === site.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 pt-5 border-t border-neutral-100 dark:border-white/5">
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
                                <div className="bg-neutral-50 dark:bg-white/[0.03] rounded-xl p-3">
                                  <p className="text-xs text-neutral-500 mb-1">Client</p>
                                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">{site.client}</p>
                                </div>
                                <div className="bg-neutral-50 dark:bg-white/[0.03] rounded-xl p-3">
                                  <p className="text-xs text-neutral-500 mb-1">Monthly Gen</p>
                                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">{site.monthGen.toLocaleString()} kWh</p>
                                </div>
                                <div className="bg-neutral-50 dark:bg-white/[0.03] rounded-xl p-3">
                                  <p className="text-xs text-neutral-500 mb-1">Peak Power</p>
                                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">{site.peakPower} kW</p>
                                </div>
                                <div className="bg-neutral-50 dark:bg-white/[0.03] rounded-xl p-3">
                                  <p className="text-xs text-neutral-500 mb-1">Revenue Saved</p>
                                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">Rs. {site.revenue.toLocaleString()}</p>
                                </div>
                              </div>

                              <div className="grid sm:grid-cols-2 gap-4">
                                <div className="bg-neutral-50 dark:bg-white/[0.03] rounded-xl p-4">
                                  <p className="text-xs text-neutral-500 mb-3">Panel Performance</p>
                                  <PanelGrid panels={site.panels} efficiency={site.efficiency} />
                                </div>
                                <div className="bg-neutral-50 dark:bg-white/[0.03] rounded-xl p-4">
                                  <p className="text-xs text-neutral-500 mb-3">System Details</p>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-neutral-500">Panel Type</span>
                                      <span className="font-medium text-neutral-900 dark:text-white">{site.type}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-neutral-500">Inverter</span>
                                      <span className="font-medium text-neutral-900 dark:text-white">{site.inverter}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-neutral-500">Installed</span>
                                      <span className="font-medium text-neutral-900 dark:text-white">{site.installed}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-neutral-500">CO2 Offset</span>
                                      <span className="font-medium text-green-600 dark:text-green-400">{site.co2Saved} Tons</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Alerts + Quick Stats */}
          <div className="space-y-6">
            {/* Revenue Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-2 mb-4">
                <IndianRupee className="w-5 h-5" />
                <h3 className="font-bold">Revenue Impact</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-yellow-100 text-xs">Monthly Savings</p>
                  <p className="text-3xl font-bold">Rs. {(totalRevenue / 1000).toFixed(0)}K</p>
                </div>
                <div className="w-full h-px bg-white/20" />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-yellow-100 text-xs">Annual Projected</p>
                    <p className="text-lg font-bold">Rs. {((totalRevenue * 12) / 100000).toFixed(1)}L</p>
                  </div>
                  <div>
                    <p className="text-yellow-100 text-xs">ROI Period</p>
                    <p className="text-lg font-bold">3.2 Years</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="bg-white dark:bg-white/[0.03] rounded-2xl p-5 border border-neutral-200/60 dark:border-white/[0.06]"
            >
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-4 h-4 text-yellow-500" />
                <h3 className="font-bold text-neutral-900 dark:text-white text-sm">Alerts & Updates</h3>
              </div>
              <div className="space-y-3">
                {alerts.map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 + i * 0.08 }}
                    className="flex gap-3"
                  >
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                      alert.type === "critical" ? "bg-red-500" :
                      alert.type === "warning" ? "bg-orange-500" : "bg-blue-500"
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">{alert.message}</p>
                      <p className="text-[10px] text-neutral-400 mt-0.5 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />{alert.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Environmental Impact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="bg-gradient-to-br from-emerald-500/10 to-green-500/5 dark:from-emerald-500/5 dark:to-green-500/[0.02] rounded-2xl p-5 border border-emerald-200/60 dark:border-emerald-500/10"
            >
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-neutral-900 dark:text-white text-sm">Environmental Impact</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-600 dark:text-neutral-400">CO2 Offset This Month</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{totalCO2.toFixed(1)} Tons</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-600 dark:text-neutral-400">Trees Equivalent</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{Math.round(totalCO2 * 45)} Trees</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-neutral-600 dark:text-neutral-400">Homes Powered</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{Math.round(totalMonthGen / 300)} Homes</span>
                </div>
                <div className="w-full bg-emerald-200/50 dark:bg-emerald-500/10 rounded-full h-2 mt-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "78%" }}
                    transition={{ delay: 1.3, duration: 1 }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400"
                  />
                </div>
                <p className="text-[10px] text-neutral-500 text-center">78% of annual sustainability goal achieved</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
