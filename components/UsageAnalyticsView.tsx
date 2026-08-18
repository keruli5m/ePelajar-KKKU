import React, { useState, useEffect, useMemo } from 'react';
import {
  Activity,
  Users,
  Eye,
  Calendar,
  Smartphone,
  Laptop,
  Tablet,
  TrendingUp,
  Clock,
  Radio,
  Sparkles,
  Search,
  CheckCircle2,
  FileText
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { UsageAnalyticsStats, RealtimeEvent } from '../types';
import { analyticsTracker } from '../services/analyticsTracker';

const DEVICE_COLORS = ['#6366f1', '#3b82f6', '#10b981'];
const MODULE_COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

export const UsageAnalyticsView: React.FC = () => {
  const [stats, setStats] = useState<UsageAnalyticsStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    // Subscribe to real-time telemetry stream
    const unsubscribe = analyticsTracker.subscribeToRealtimeStats((updatedStats) => {
      setStats(updatedStats);
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  // Filtered Events Feed
  const filteredEvents = useMemo(() => {
    if (!stats?.recentEvents) return [];
    return stats.recentEvents.filter(ev => {
      const matchType = filterType === 'all' || ev.type === filterType;
      const matchSearch = !searchQuery || 
        ev.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (ev.details && ev.details.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (ev.path && ev.path.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchType && matchSearch;
    });
  }, [stats?.recentEvents, filterType, searchQuery]);

  const topClass = useMemo(() => {
    if (!stats?.classTimetableViews || stats.classTimetableViews.length === 0) return { className: 'SPP 1A', count: 0 };
    return stats.classTimetableViews[0];
  }, [stats?.classTimetableViews]);

  const formatUptime = (seconds?: number) => {
    if (!seconds) return '0m';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) return `${hrs}j ${mins}m`;
    return `${mins} minit`;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 size={18} className="text-emerald-400" />
          <span className="text-sm font-medium">{notification}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Activity size={26} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  Papan Pemuka Penggunaan Real-Time
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Live Sync
                </span>
              </div>
              <p className="text-slate-500 text-xs md:text-sm font-medium">
                Pemantauan trafik, sesi aktif pelajar & corak penggunaan portal ePelajar Kolej Komuniti Kulim
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TOP KPI STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* Card 1: Active Online Users */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Radio size={120} />
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Pengguna Semasa</span>
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl md:text-5xl font-black tracking-tight text-white">
              {stats?.activeUsers ?? 1}
            </span>
            <span className="text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800/60">
              Aktif Sekarang
            </span>
          </div>
          <p className="text-xs text-indigo-200/80 mt-3 font-medium flex items-center gap-1.5">
            <Users size={14} /> Sesi serentak terkoneksi secara langsung
          </p>
        </div>

        {/* Card 2: Total Page Views */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Paparan Halaman</span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <Eye size={18} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-black text-slate-900">
                {stats?.todayPageViews ?? 0}
              </span>
              <span className="text-xs font-semibold text-slate-500">hari ini</span>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Keseluruhan:</span>
            <span className="font-bold text-slate-800">{stats?.totalPageViews?.toLocaleString() ?? 0} paparan</span>
          </div>
        </div>

        {/* Card 3: Top Class Schedule */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Jadual Paling Kerap</span>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <Calendar size={18} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl md:text-3xl font-black text-indigo-600">
                {topClass.className}
              </span>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Jumlah Semakan:</span>
            <span className="font-bold text-emerald-600">{topClass.count} kali disemak</span>
          </div>
        </div>

        {/* Card 4: System Uptime & Events */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Tindakan Direkod</span>
              <div className="p-2 bg-violet-50 text-violet-600 rounded-xl">
                <TrendingUp size={18} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-black text-slate-900">
                {stats?.totalEvents?.toLocaleString() ?? 0}
              </span>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1"><Clock size={13} /> Uptime Server:</span>
            <span className="font-bold text-slate-800">{formatUptime(stats?.uptimeSeconds)}</span>
          </div>
        </div>

      </div>

      {/* CHARTS GRID: Realtime Flow + 24hr Peak */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Real-time Minute-by-Minute Flow Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base md:text-lg font-bold text-slate-900">Aliran Trafik Masa Nyata</h3>
                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-md">Minit-ke-Minit</span>
              </div>
              <p className="text-xs text-slate-500">Bilangan interaksi & pelajar aktif bagi 20 minit terkini</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-indigo-500" />
                <span>Paparan / Interaksi</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span>Pengguna Aktif</span>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.minuteTraffic || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                  labelStyle={{ fontWeight: 'bold', color: '#cbd5e1' }}
                />
                <Area type="monotone" dataKey="views" name="Paparan Halaman" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorViews)" />
                <Area type="monotone" dataKey="activeUsers" name="Pengguna Aktif" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Breakdown Donut */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base md:text-lg font-bold text-slate-900">Peranti Pelajar</h3>
            <p className="text-xs text-slate-500">Pecahan jenis peranti mengakses portal</p>
          </div>

          <div className="h-52 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.deviceBreakdown || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {(stats?.deviceBreakdown || []).map((_, index) => (
                    <Cell key={`cell-${index}`} fill={DEVICE_COLORS[index % DEVICE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            {(stats?.deviceBreakdown || []).map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: DEVICE_COLORS[idx % DEVICE_COLORS.length] }} />
                  <span className="font-medium text-slate-700">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{item.value} sesi</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SECOND ROW CHARTS: Module Popularity & Timetable Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Module Views Bar Chart */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h3 className="text-base md:text-lg font-bold text-slate-900">Modul Paling Popular</h3>
            <p className="text-xs text-slate-500">Jumlah lawatan mengikut seksyen portal</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.moduleViews || []} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="module" type="category" tick={{ fontSize: 11, fill: '#475569', fontWeight: 500 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="count" name="Jumlah Paparan" fill="#4f46e5" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Timetable Lookups Breakdown (SPP & SMP) */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h3 className="text-base md:text-lg font-bold text-slate-900">Semakan Jadual Mengikut Kelas</h3>
            <p className="text-xs text-slate-500">Kadar carian jadual waktu bagi 8 kelas Sesi I 2026/2027</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.classTimetableViews || []} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="className" tick={{ fontSize: 11, fill: '#475569', fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="count" name="Semakan" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* LIVE ACTIVITY STREAM / TELEMETRY FEED */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base md:text-lg font-bold text-slate-900">Log Aktiviti & Tindakan Masa Nyata</h3>
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-xs text-slate-500">Suapan langsung tindakan pengguna yang diproses oleh enjin analitik</p>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Cari aktiviti..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-40 sm:w-48"
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="py-1.5 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700 font-medium"
            >
              <option value="all">Semua Jenis</option>
              <option value="timetable_view">Semakan Jadual</option>
              <option value="page_view">Paparan Halaman</option>
              <option value="announcement_view">Hebahan & Aktiviti</option>
              <option value="form_click">Borang & Muat Turun</option>
              <option value="directory_search">Carian Direktori</option>
            </select>
          </div>
        </div>

        {/* Event List */}
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1 no-scrollbar">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              Tiada rekod aktiviti sepadan ditemui.
            </div>
          ) : (
            filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="p-4 bg-slate-50 hover:bg-indigo-50/40 border border-slate-200/60 rounded-2xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`p-2.5 rounded-xl text-xs shrink-0 ${
                    ev.type === 'timetable_view' ? 'bg-indigo-100 text-indigo-700' :
                    ev.type === 'announcement_view' ? 'bg-amber-100 text-amber-700' :
                    ev.type === 'form_click' ? 'bg-blue-100 text-blue-700' :
                    ev.type === 'directory_search' ? 'bg-teal-100 text-teal-700' :
                    'bg-slate-200 text-slate-700'
                  }`}>
                    {ev.type === 'timetable_view' ? <Calendar size={16} /> :
                     ev.type === 'announcement_view' ? <Sparkles size={16} /> :
                     ev.type === 'form_click' ? <FileText size={16} /> :
                     ev.type === 'directory_search' ? <Search size={16} /> :
                     <Activity size={16} />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-xs md:text-sm font-bold text-slate-900">{ev.label}</h4>
                      <span className="text-[10px] font-mono text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {ev.path || '/'}
                      </span>
                    </div>
                    {ev.details && (
                      <p className="text-xs text-slate-500 mt-0.5">{ev.details}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400 shrink-0 self-end sm:self-center">
                  <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200 text-slate-600 text-[11px] font-medium">
                    {ev.deviceType === 'mobile' ? <Smartphone size={13} /> :
                     ev.deviceType === 'tablet' ? <Tablet size={13} /> :
                     <Laptop size={13} />}
                    {ev.deviceType}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{ev.timestamp}</span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
};

export default UsageAnalyticsView;
