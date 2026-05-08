"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Battery,
  BatteryWarning,
  ThermometerSun,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Filter,
  TrendingUp,
  Activity,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Bell,
  Search,
} from "lucide-react";

/* ─── Sample battery fleet data ─── */
const batteries = [
  { id: "BAT-001", name: "Main UPS Bank A", location: "Coimbatore HQ", type: "200Ah Tubular", voltage: 12.6, temp: 28, health: 94, cycles: 312, status: "healthy", lastCheck: "2 hrs ago", installed: "2022-03-15", client: "KPR Textiles" },
  { id: "BAT-002", name: "Main UPS Bank B", location: "Coimbatore HQ", type: "200Ah Tubular", voltage: 12.4, temp: 30, health: 87, cycles: 489, status: "healthy", lastCheck: "2 hrs ago", installed: "2021-08-10", client: "KPR Textiles" },
  { id: "BAT-003", name: "Server Room UPS", location: "Coimbatore HQ", type: "100Ah SMF", voltage: 12.1, temp: 35, health: 72, cycles: 678, status: "warning", lastCheck: "4 hrs ago", installed: "2020-11-22", client: "CDE Electronics" },
  { id: "BAT-004", name: "Solar Backup", location: "Annur Branch", type: "150Ah Lithium", voltage: 13.2, temp: 26, health: 98, cycles: 145, status: "healthy", lastCheck: "1 hr ago", installed: "2023-06-01", client: "Villa Project RS Puram" },
  { id: "BAT-005", name: "Factory Floor A", location: "SIDCO Industrial", type: "200Ah Tubular", voltage: 11.8, temp: 38, health: 54, cycles: 892, status: "critical", lastCheck: "6 hrs ago", installed: "2019-04-18", client: "SIDCO Factory" },
  { id: "BAT-006", name: "Emergency Backup", location: "Coimbatore HQ", type: "100Ah SMF", voltage: 12.5, temp: 29, health: 91, cycles: 234, status: "healthy", lastCheck: "3 hrs ago", installed: "2022-12-05", client: "City Hospital" },
  { id: "BAT-007", name: "Office Inverter", location: "Annur Branch", type: "150Ah Tubular", voltage: 12.3, temp: 31, health: 81, cycles: 445, status: "healthy", lastCheck: "5 hrs ago", installed: "2021-05-20", client: "Apartment Complex" },
  { id: "BAT-008", name: "CNC Machine UPS", location: "SIDCO Industrial", type: "200Ah SMF", voltage: 11.9, temp: 36, health: 63, cycles: 756, status: "warning", lastCheck: "1 hr ago", installed: "2020-02-14", client: "CNC Machine Shop" },
];

const alerts = [
  { type: "critical", message: "BAT-005 health below 60% — schedule replacement", time: "10 min ago" },
  { type: "warning", message: "BAT-003 temperature above 34°C — check ventilation", time: "1 hr ago" },
  { type: "warning", message: "BAT-008 voltage dropping — possible cell degradation", time: "2 hrs ago" },
  { type: "info", message: "BAT-004 performing optimally — 98% health score", time: "3 hrs ago" },
  { type: "info", message: "Monthly fleet report generated successfully", time: "5 hrs ago" },
];

/* Last 12 months performance data */
const monthlyData = [
  { month: "Jun", health: 89, replacements: 0 },
  { month: "Jul", health: 88, replacements: 1 },
  { month: "Aug", health: 87, replacements: 0 },
  { month: "Sep", health: 86, replacements: 0 },
  { month: "Oct", health: 85, replacements: 2 },
  { month: "Nov", health: 84, replacements: 0 },
  { month: "Dec", health: 85, replacements: 1 },
  { month: "Jan", health: 84, replacements: 0 },
  { month: "Feb", health: 83, replacements: 0 },
  { month: "Mar", health: 82, replacements: 1 },
  { month: "Apr", health: 83, replacements: 0 },
  { month: "May", health: 82, replacements: 0 },
];

function HealthGauge({ value, size = 120 }: { value: number; size?: number }) {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  const color = value >= 80 ? "#22c55e" : value >= 60 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth={8} className="text-neutral-200 dark:text-white/10" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round"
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
          {value}%
        </motion.span>
        <span className="text-[10px] text-neutral-500 uppercase tracking-wider">Health</span>
      </div>
    </div>
  );
}

export default function BatteryAnalytics() {
  const [selectedBattery, setSelectedBattery] = useState<string | null>(null);
  const [filterLocation, setFilterLocation] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = batteries.filter((b) => {
    if (filterLocation !== "all" && b.location !== filterLocation) return false;
    if (filterStatus !== "all" && b.status !== filterStatus) return false;
    return true;
  });

  const fleetHealth = Math.round(batteries.reduce((a, b) => a + b.health, 0) / batteries.length);
  const criticalCount = batteries.filter((b) => b.status === "critical").length;
  const warningCount = batteries.filter((b) => b.status === "warning").length;
  const healthyCount = batteries.filter((b) => b.status === "healthy").length;

  const selected = batteries.find((b) => b.id === selectedBattery);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
            <Battery className="w-6 h-6 text-blue-500" />
            Battery Analytics
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Real-time monitoring for {batteries.length} batteries across 3 locations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors">
            <RefreshCw className="w-3.5 h-3.5" /> Sync Now
          </button>
          <button className="relative flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors">
            <Bell className="w-3.5 h-3.5" /> Alerts
            {(criticalCount + warningCount) > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                {criticalCount + warningCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Fleet Health", value: `${fleetHealth}%`, icon: Activity, trend: "-1.2%", trendDown: true, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Healthy", value: healthyCount.toString(), icon: CheckCircle, trend: "Stable", trendDown: false, color: "text-green-500", bg: "bg-green-500/10" },
          { label: "Warnings", value: warningCount.toString(), icon: AlertTriangle, trend: "+1", trendDown: true, color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "Critical", value: criticalCount.toString(), icon: BatteryWarning, trend: "Action needed", trendDown: true, color: "text-red-500", bg: "bg-red-500/10" },
        ].map((kpi) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200/60 dark:border-white/[0.06]"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs ${kpi.trendDown ? "text-red-500" : "text-green-500"}`}>
                {kpi.trendDown ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                {kpi.trend}
              </div>
            </div>
            <div className="text-2xl font-bold text-neutral-900 dark:text-white">{kpi.value}</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{kpi.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Battery fleet list */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </div>
            <select
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="text-xs px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300"
            >
              <option value="all">All Locations</option>
              <option value="Coimbatore HQ">Coimbatore HQ</option>
              <option value="Annur Branch">Annur Branch</option>
              <option value="SIDCO Industrial">SIDCO Industrial</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="text-xs px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300"
            >
              <option value="all">All Status</option>
              <option value="healthy">Healthy</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
            <span className="text-xs text-neutral-400 ml-auto">{filtered.length} batteries</span>
          </div>

          {/* Battery cards */}
          <div className="space-y-3">
            {filtered.map((bat, i) => (
              <motion.div
                key={bat.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedBattery(bat.id === selectedBattery ? null : bat.id)}
                className={`bg-white dark:bg-neutral-900 rounded-xl border transition-all cursor-pointer hover:shadow-md ${
                  selectedBattery === bat.id
                    ? "border-blue-500/50 shadow-lg shadow-blue-500/5"
                    : "border-neutral-200/60 dark:border-white/[0.06]"
                }`}
              >
                <div className="p-4 flex items-center gap-4">
                  {/* Health indicator */}
                  <div className="relative shrink-0">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      bat.status === "critical" ? "bg-red-500/10" : bat.status === "warning" ? "bg-amber-500/10" : "bg-green-500/10"
                    }`}>
                      <span className={`text-lg font-bold ${
                        bat.status === "critical" ? "text-red-500" : bat.status === "warning" ? "text-amber-500" : "text-green-500"
                      }`}>
                        {bat.health}
                      </span>
                    </div>
                    <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900 ${
                      bat.status === "critical" ? "bg-red-500 animate-pulse" : bat.status === "warning" ? "bg-amber-500" : "bg-green-500"
                    }`} />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-neutral-900 dark:text-white truncate">{bat.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-500 font-mono">{bat.id}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{bat.location}</span>
                      <span>{bat.type}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{bat.lastCheck}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="hidden sm:flex items-center gap-6 shrink-0">
                    <div className="text-center">
                      <div className="text-sm font-semibold text-neutral-900 dark:text-white">{bat.voltage}V</div>
                      <div className="text-[10px] text-neutral-500">Voltage</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-sm font-semibold ${bat.temp > 34 ? "text-red-500" : "text-neutral-900 dark:text-white"}`}>{bat.temp}°C</div>
                      <div className="text-[10px] text-neutral-500">Temp</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-neutral-900 dark:text-white">{bat.cycles}</div>
                      <div className="text-[10px] text-neutral-500">Cycles</div>
                    </div>
                  </div>
                </div>

                {/* Expanded detail */}
                <AnimatePresence>
                  {selectedBattery === bat.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-neutral-100 dark:border-white/5"
                    >
                      <div className="p-4 grid sm:grid-cols-3 gap-4">
                        <div>
                          <div className="text-xs text-neutral-500 mb-1">Client</div>
                          <div className="text-sm font-medium text-neutral-900 dark:text-white">{bat.client}</div>
                        </div>
                        <div>
                          <div className="text-xs text-neutral-500 mb-1">Installed</div>
                          <div className="text-sm font-medium text-neutral-900 dark:text-white">{bat.installed}</div>
                        </div>
                        <div>
                          <div className="text-xs text-neutral-500 mb-1">Est. Replacement</div>
                          <div className={`text-sm font-medium ${bat.health < 60 ? "text-red-500" : bat.health < 80 ? "text-amber-500" : "text-green-500"}`}>
                            {bat.health < 60 ? "Within 1 month" : bat.health < 80 ? "6-12 months" : "12+ months"}
                          </div>
                        </div>
                        {/* Mini voltage bar chart */}
                        <div className="sm:col-span-3">
                          <div className="text-xs text-neutral-500 mb-2">Last 7 days voltage trend</div>
                          <div className="flex items-end gap-1 h-16">
                            {[12.4, 12.5, 12.3, 12.6, 12.4, 12.2, bat.voltage].map((v, j) => (
                              <motion.div
                                key={j}
                                initial={{ height: 0 }}
                                animate={{ height: `${((v - 11) / 2.5) * 100}%` }}
                                transition={{ delay: j * 0.05, duration: 0.4 }}
                                className={`flex-1 rounded-t ${
                                  v < 12 ? "bg-red-400" : v < 12.3 ? "bg-amber-400" : "bg-blue-400"
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex justify-between text-[10px] text-neutral-400 mt-1">
                            <span>7d ago</span><span>Today</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Fleet health gauge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200/60 dark:border-white/[0.06] text-center"
          >
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-4">Fleet Health Score</h3>
            <div className="flex justify-center mb-4">
              <HealthGauge value={fleetHealth} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-green-500/10">
                <div className="text-lg font-bold text-green-500">{healthyCount}</div>
                <div className="text-[10px] text-neutral-500">Good</div>
              </div>
              <div className="p-2 rounded-lg bg-amber-500/10">
                <div className="text-lg font-bold text-amber-500">{warningCount}</div>
                <div className="text-[10px] text-neutral-500">Warning</div>
              </div>
              <div className="p-2 rounded-lg bg-red-500/10">
                <div className="text-lg font-bold text-red-500">{criticalCount}</div>
                <div className="text-[10px] text-neutral-500">Critical</div>
              </div>
            </div>
          </motion.div>

          {/* Monthly trend chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200/60 dark:border-white/[0.06]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">12-Month Trend</h3>
              <BarChart3 className="w-4 h-4 text-neutral-400" />
            </div>
            <div className="flex items-end gap-1 h-24">
              {monthlyData.map((m, i) => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${m.health}%` }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className={`w-full rounded-t transition-colors ${
                      m.health >= 85 ? "bg-blue-400" : m.health >= 80 ? "bg-blue-300" : "bg-amber-400"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[9px] text-neutral-400 mt-1">
              {monthlyData.map((m) => <span key={m.month}>{m.month}</span>)}
            </div>
          </motion.div>

          {/* Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200/60 dark:border-white/[0.06]"
          >
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
              <Bell className="w-4 h-4 text-neutral-400" /> Recent Alerts
            </h3>
            <div className="space-y-3">
              {alerts.map((alert, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                    alert.type === "critical" ? "bg-red-500 animate-pulse" : alert.type === "warning" ? "bg-amber-500" : "bg-blue-400"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">{alert.message}</p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
