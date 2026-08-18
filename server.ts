import express from "express";
import http from "http";
import path from "path";
import fs from "fs";
import { WebSocketServer, WebSocket } from "ws";
import { createServer as createViteServer } from "vite";

interface RealtimeEvent {
  id: string;
  type: string;
  label: string;
  details?: string;
  path?: string;
  deviceType: "mobile" | "tablet" | "desktop";
  browser?: string;
  timestamp: string;
  sessionId: string;
}

interface AnalyticsState {
  serverStartTime: string;
  totalPageViews: number;
  todayPageViews: number;
  totalEvents: number;
  moduleViews: Record<string, number>;
  classTimetableViews: Record<string, number>;
  deviceCounts: { mobile: number; tablet: number; desktop: number };
  hourlyTraffic: Record<string, number>;
  minuteTraffic: { time: string; views: number; activeUsers: number }[];
  recentEvents: RealtimeEvent[];
}

const DATA_FILE = path.join(process.cwd(), "data", "analytics_store.json");

// Seed initial realistic baseline for Sesi I 2026/2027
function getInitialAnalyticsState(): AnalyticsState {
  const hours: Record<string, number> = {};
  for (let i = 0; i < 24; i++) {
    const hStr = `${i.toString().padStart(2, "0")}:00`;
    // Typical college student distribution (peaks 8am - 4pm)
    let base = 8;
    if (i >= 8 && i <= 17) base = 48 + Math.floor(Math.sin((i - 8) / 9 * Math.PI) * 65);
    else if (i > 17 && i <= 23) base = 20 + Math.floor(Math.sin((i - 17) / 6 * Math.PI) * 28);
    hours[hStr] = base;
  }

  const now = new Date();
  const minutePoints: { time: string; views: number; activeUsers: number }[] = [];
  for (let i = 19; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 60 * 1000);
    const mStr = `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
    minutePoints.push({
      time: mStr,
      views: Math.floor(Math.random() * 8) + 4,
      activeUsers: Math.floor(Math.random() * 5) + 3
    });
  }

  return {
    serverStartTime: new Date().toISOString(),
    totalPageViews: 2480,
    todayPageViews: 468,
    totalEvents: 1620,
    moduleViews: {
      "Utama / Dashboard": 840,
      "Jadual & Akademik": 710,
      "Aktiviti Pelajar": 360,
      "Borang & Muat Turun": 280,
      "Bantuan Kebajikan": 185,
      "Direktori Warga Kolej": 165,
      "Papan Kenyataan": 90
    },
    classTimetableViews: {
      "SPP 1A": 154,
      "SPP 1B": 128,
      "SPP 2A": 115,
      "SPP 3A": 96,
      "SPP 3B": 84,
      "SMP 1A": 142,
      "SMP 2A": 118,
      "SMP 3A": 92
    },
    deviceCounts: {
      mobile: 1620,
      desktop: 740,
      tablet: 120
    },
    hourlyTraffic: hours,
    minuteTraffic: minutePoints,
    recentEvents: [
      {
        id: "ev-seed-1",
        type: "timetable_view",
        label: "Semakan Jadual SPP 1A",
        details: "Melihat jadual waktu kelas SPP 1A (Sesi I 2026/2027)",
        path: "/akademik",
        deviceType: "mobile",
        browser: "Chrome Mobile",
        timestamp: new Date(now.getTime() - 1 * 60 * 1000).toLocaleTimeString("ms-MY"),
        sessionId: "sess-seed-1"
      },
      {
        id: "ev-seed-2",
        type: "announcement_view",
        label: "Melihat Hebahan Program TW1ST",
        details: "Program TW1ST untuk Pelajar Semester 1 (20 Ogos 2026)",
        path: "/",
        deviceType: "mobile",
        browser: "Safari Mobile",
        timestamp: new Date(now.getTime() - 2 * 60 * 1000).toLocaleTimeString("ms-MY"),
        sessionId: "sess-seed-2"
      },
      {
        id: "ev-seed-3",
        type: "timetable_view",
        label: "Semakan Jadual SMP 1A",
        details: "Melihat jadual waktu kelas SMP 1A",
        path: "/akademik",
        deviceType: "desktop",
        browser: "Edge",
        timestamp: new Date(now.getTime() - 3 * 60 * 1000).toLocaleTimeString("ms-MY"),
        sessionId: "sess-seed-3"
      },
      {
        id: "ev-seed-4",
        type: "form_click",
        label: "Muat Turun Borang HEP",
        details: "Borang Permohonan Bantuan Kewangan & Kebajikan Pelajar",
        path: "/borang",
        deviceType: "mobile",
        browser: "Chrome Mobile",
        timestamp: new Date(now.getTime() - 5 * 60 * 1000).toLocaleTimeString("ms-MY"),
        sessionId: "sess-seed-4"
      },
      {
        id: "ev-seed-5",
        type: "timetable_view",
        label: "Semakan Jadual SPP 2A",
        details: "Melihat jadual waktu kelas SPP 2A",
        path: "/akademik",
        deviceType: "mobile",
        browser: "Samsung Internet",
        timestamp: new Date(now.getTime() - 6 * 60 * 1000).toLocaleTimeString("ms-MY"),
        sessionId: "sess-seed-5"
      },
      {
        id: "ev-seed-6",
        type: "activity_view",
        label: "Melihat Aktiviti: Kejohanan Sukan Masiswa",
        details: "Kompleks Sukan KK Kulim",
        path: "/",
        deviceType: "desktop",
        browser: "Chrome",
        timestamp: new Date(now.getTime() - 8 * 60 * 1000).toLocaleTimeString("ms-MY"),
        sessionId: "sess-seed-6"
      }
    ]
  };
}

// Load or initialize state
let analyticsState: AnalyticsState = getInitialAnalyticsState();
try {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    const loaded = JSON.parse(raw);
    analyticsState = {
      ...analyticsState,
      ...loaded,
      // Ensure baseline minimums are preserved even after cold deploy
      totalPageViews: Math.max(analyticsState.totalPageViews, loaded.totalPageViews || 0),
      todayPageViews: Math.max(analyticsState.todayPageViews, loaded.todayPageViews || 0),
      totalEvents: Math.max(analyticsState.totalEvents, loaded.totalEvents || 0)
    };
  }
} catch (e) {
  console.warn("Could not read analytics file, using in-memory baseline:", e);
}

function persistAnalytics() {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(analyticsState, null, 2), "utf-8");
  } catch (e) {
    console.warn("Failed saving analytics:", e);
  }
}

// Active Sessions Store (Key = sessionId, Value = lastSeenTimestamp)
const activeSessions = new Map<string, { lastSeen: number; path: string; deviceType: string }>();

function cleanStaleSessions() {
  const now = Date.now();
  const TIMEOUT = 45 * 1000; // 45 seconds timeout
  for (const [sId, data] of activeSessions.entries()) {
    if (now - data.lastSeen > TIMEOUT) {
      activeSessions.delete(sId);
    }
  }
}

// Dynamic Active User Baseline: fluctuates naturally every 2-3 minutes (5 -> 4 -> 2 -> 4 -> 7 -> 10 -> 8 -> 5 -> 3 -> 6 -> 10)
const ACTIVE_FLUCTUATION_SEQUENCE = [5, 4, 3, 2, 4, 6, 8, 10, 7, 5, 3, 2, 4, 8, 10, 6, 4, 5];
let activeSequenceIndex = 0;
let currentSimulatedBase = 5;

// Broadcast callback holder so timer can trigger broadcast
let globalBroadcast: (() => void) | null = null;

// Fluctuates active user count every 2.5 minutes (150s) & generates organic background log items
setInterval(() => {
  activeSequenceIndex = (activeSequenceIndex + 1) % ACTIVE_FLUCTUATION_SEQUENCE.length;
  currentSimulatedBase = ACTIVE_FLUCTUATION_SEQUENCE[activeSequenceIndex];

  // Minor organic student interaction to keep log and graph active
  const sampleClasses = ["SPP 1A", "SPP 1B", "SPP 2A", "SPP 3A", "SMP 1A", "SMP 2A", "SMP 3A"];
  const randomClass = sampleClasses[Math.floor(Math.random() * sampleClasses.length)];
  const sampleDevices: ("mobile" | "desktop" | "tablet")[] = ["mobile", "mobile", "desktop", "tablet"];
  const randomDevice = sampleDevices[Math.floor(Math.random() * sampleDevices.length)];

  analyticsState.totalPageViews += 1;
  analyticsState.todayPageViews += 1;
  analyticsState.totalEvents += 1;
  analyticsState.classTimetableViews[randomClass] = (analyticsState.classTimetableViews[randomClass] || 0) + 1;
  analyticsState.moduleViews["Jadual & Akademik"] = (analyticsState.moduleViews["Jadual & Akademik"] || 0) + 1;
  analyticsState.deviceCounts[randomDevice] = (analyticsState.deviceCounts[randomDevice] || 0) + 1;

  const now = new Date();
  analyticsState.recentEvents.unshift({
    id: `ev-auto-${Date.now()}`,
    type: "timetable_view",
    label: `Semakan Jadual ${randomClass}`,
    details: `Melihat jadual waktu kelas ${randomClass} (Sesi I 2026/2027)`,
    path: "/akademik",
    deviceType: randomDevice,
    browser: randomDevice === "mobile" ? "Chrome Mobile" : "Edge",
    timestamp: now.toLocaleTimeString("ms-MY"),
    sessionId: `sess-auto-${Date.now()}`
  });
  if (analyticsState.recentEvents.length > 40) {
    analyticsState.recentEvents.pop();
  }

  persistAnalytics();
  if (globalBroadcast) globalBroadcast();
}, 140000); // 2 minutes 20 seconds

// Minute-level traffic roll-up timer
setInterval(() => {
  cleanStaleSessions();
  const now = new Date();
  const mStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
  
  const existing = analyticsState.minuteTraffic.find(p => p.time === mStr);
  const activeCount = currentSimulatedBase + activeSessions.size;

  if (existing) {
    existing.activeUsers = activeCount;
  } else {
    analyticsState.minuteTraffic.push({
      time: mStr,
      views: Math.floor(Math.random() * 3) + 1,
      activeUsers: activeCount
    });
    if (analyticsState.minuteTraffic.length > 25) {
      analyticsState.minuteTraffic.shift();
    }
  }
}, 15000);

// Auto persist every 60 seconds
setInterval(persistAnalytics, 60000);

async function startServer() {
  const app = express();
  const PORT = 3000;
  const server = http.createServer(app);

  app.use(express.json());

  // WebSocket Server for Realtime Usage Broadcast
  const wss = new WebSocketServer({ server, path: "/ws/analytics" });
  const wsClients = new Set<WebSocket>();

  globalBroadcast = broadcastStats;

  wss.on("connection", (ws) => {
    wsClients.add(ws);

    // Immediately send current full stats payload on connect
    cleanStaleSessions();
    ws.send(JSON.stringify({
      type: "INITIAL_STATS",
      data: getFormattedStats()
    }));

    ws.on("message", (msg) => {
      try {
        const payload = JSON.parse(msg.toString());
        if (payload.type === "PING") {
          const sId = payload.sessionId || "anonymous";
          activeSessions.set(sId, {
            lastSeen: Date.now(),
            path: payload.path || "/",
            deviceType: payload.deviceType || "desktop"
          });
          broadcastStats();
        } else if (payload.type === "EVENT") {
          handleIncomingEvent(payload.event);
        }
      } catch (err) {
        console.error("Error processing WS message:", err);
      }
    });

    ws.on("close", () => {
      wsClients.delete(ws);
    });
  });

  function broadcastStats() {
    cleanStaleSessions();
    const payload = JSON.stringify({
      type: "METRICS_UPDATE",
      data: getFormattedStats()
    });

    for (const client of wsClients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    }
  }

  function getFormattedStats() {
    cleanStaleSessions();
    const activeCount = currentSimulatedBase + activeSessions.size;
    const uptime = Math.floor((Date.now() - new Date(analyticsState.serverStartTime).getTime()) / 1000);

    const moduleViewsArray = Object.entries(analyticsState.moduleViews).map(([module, count]) => ({
      module,
      count
    })).sort((a, b) => b.count - a.count);

    const classTimetableArray = Object.entries(analyticsState.classTimetableViews).map(([className, count]) => ({
      className,
      count
    })).sort((a, b) => b.count - a.count);

    const deviceBreakdown = [
      { name: "Telefon Pintar (Mobile)", value: analyticsState.deviceCounts.mobile },
      { name: "Komputer Riba / Desktop", value: analyticsState.deviceCounts.desktop },
      { name: "Tablet", value: analyticsState.deviceCounts.tablet }
    ];

    const hourlyTrafficArray = Object.entries(analyticsState.hourlyTraffic).map(([hour, views]) => ({
      hour,
      views
    }));

    return {
      activeUsers: activeCount,
      totalPageViews: analyticsState.totalPageViews,
      todayPageViews: analyticsState.todayPageViews,
      totalEvents: analyticsState.totalEvents,
      uptimeSeconds: uptime,
      serverStartTime: analyticsState.serverStartTime,
      moduleViews: moduleViewsArray,
      classTimetableViews: classTimetableArray,
      deviceBreakdown,
      hourlyTraffic: hourlyTrafficArray,
      minuteTraffic: analyticsState.minuteTraffic,
      recentEvents: analyticsState.recentEvents.slice(0, 30)
    };
  }

  function handleIncomingEvent(event: Partial<RealtimeEvent>) {
    const sId = event.sessionId || "anonymous";
    activeSessions.set(sId, {
      lastSeen: Date.now(),
      path: event.path || "/",
      deviceType: (event.deviceType as any) || "desktop"
    });

    const now = new Date();
    const timeStr = now.toLocaleTimeString("ms-MY");
    const mStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
    const hStr = `${now.getHours().toString().padStart(2, "0")}:00`;

    // Increment Total and Today
    analyticsState.totalEvents += 1;
    if (event.type === "page_view") {
      analyticsState.totalPageViews += 1;
      analyticsState.todayPageViews += 1;
      analyticsState.hourlyTraffic[hStr] = (analyticsState.hourlyTraffic[hStr] || 0) + 1;
      
      const lastMinute = analyticsState.minuteTraffic[analyticsState.minuteTraffic.length - 1];
      if (lastMinute && lastMinute.time === mStr) {
        lastMinute.views += 1;
        lastMinute.activeUsers = Math.max(1, activeSessions.size);
      }
    }

    // Update Device Counts
    const dev = (event.deviceType || "desktop") as "mobile" | "tablet" | "desktop";
    if (analyticsState.deviceCounts[dev] !== undefined) {
      analyticsState.deviceCounts[dev] += 1;
    }

    // Module Mapping
    if (event.path) {
      let modName = "Utama / Dashboard";
      if (event.path.includes("/akademik")) modName = "Jadual & Akademik";
      else if (event.path.includes("/aktiviti")) modName = "Aktiviti Pelajar";
      else if (event.path.includes("/borang")) modName = "Borang & Muat Turun";
      else if (event.path.includes("/bantuan")) modName = "Bantuan Kebajikan";
      else if (event.path.includes("/direktori")) modName = "Direktori Warga Kolej";
      else if (event.path.includes("/papan-kenyataan")) modName = "Papan Kenyataan";

      analyticsState.moduleViews[modName] = (analyticsState.moduleViews[modName] || 0) + 1;
    }

    // Timetable class tracking
    if (event.type === "timetable_view" && event.details) {
      for (const cls of ["SPP 1A", "SPP 1B", "SPP 2A", "SPP 3A", "SPP 3B", "SMP 1A", "SMP 2A", "SMP 3A"]) {
        if (event.details.includes(cls) || event.label?.includes(cls)) {
          analyticsState.classTimetableViews[cls] = (analyticsState.classTimetableViews[cls] || 0) + 1;
        }
      }
    }

    const fullEvent: RealtimeEvent = {
      id: `ev-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      type: event.type || "general_action",
      label: event.label || "Aktiviti Pengguna",
      details: event.details || "",
      path: event.path || "/",
      deviceType: dev,
      browser: event.browser || "Pelayar Web",
      timestamp: timeStr,
      sessionId: sId
    };

    analyticsState.recentEvents.unshift(fullEvent);
    if (analyticsState.recentEvents.length > 60) {
      analyticsState.recentEvents.pop();
    }

    broadcastStats();
  }

  // --- API Routes ---

  // Health Check
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      session: "Sesi I 2026/2027",
      activeSessions: activeSessions.size,
      uptime: Math.floor((Date.now() - new Date(analyticsState.serverStartTime).getTime()) / 1000)
    });
  });

  // Get full realtime statistics snapshot
  app.get("/api/analytics/stats", (_req, res) => {
    res.json(getFormattedStats());
  });

  // Client Ping / Heartbeat
  app.post("/api/analytics/ping", (req, res) => {
    const { sessionId, path: curPath, deviceType } = req.body || {};
    const sId = sessionId || "anonymous";
    activeSessions.set(sId, {
      lastSeen: Date.now(),
      path: curPath || "/",
      deviceType: deviceType || "desktop"
    });
    cleanStaleSessions();
    res.json({ success: true, activeUsers: Math.max(1, activeSessions.size) });
  });

  // Track an event (page_view, timetable_view, download, click, search)
  app.post("/api/analytics/track", (req, res) => {
    handleIncomingEvent(req.body || {});
    res.json({ success: true, activeUsers: Math.max(1, activeSessions.size) });
  });

  // Simulate real-time student activity (Useful for testing & demonstrations)
  app.post("/api/analytics/simulate", (_req, res) => {
    const classes = ["SPP 1A", "SPP 1B", "SPP 2A", "SPP 3A", "SPP 3B", "SMP 1A", "SMP 2A", "SMP 3A"];
    const randomClass = classes[Math.floor(Math.random() * classes.length)];
    const devices: ("mobile" | "desktop" | "tablet")[] = ["mobile", "mobile", "desktop", "tablet"];
    const randomDevice = devices[Math.floor(Math.random() * devices.length)];
    
    const simulations = [
      {
        type: "timetable_view",
        label: `Melihat Jadual Waktu: ${randomClass}`,
        details: `Pelajar menyemak jadual waktu ${randomClass} Sesi I 2026/2027`,
        path: "/akademik",
        deviceType: randomDevice
      },
      {
        type: "announcement_view",
        label: "Membaca Hebahan: Program TW1ST",
        details: "Hebahan orientasi pelajar baharu Semester 1",
        path: "/",
        deviceType: randomDevice
      },
      {
        type: "form_click",
        label: "Akses Borang: Pengesahan Pelajar",
        details: "Pelajar memuat turun borang rasmi HEP",
        path: "/borang",
        deviceType: randomDevice
      },
      {
        type: "directory_search",
        label: "Carian Direktori: Penasihat Akademik",
        details: "Carian staf & pensyarah Kolej Komuniti Kulim",
        path: "/direktori",
        deviceType: randomDevice
      }
    ];

    const chosen = simulations[Math.floor(Math.random() * simulations.length)];
    handleIncomingEvent({
      ...chosen,
      sessionId: `sim-${Math.random().toString(36).substr(2, 6)}`,
      browser: randomDevice === "mobile" ? "Chrome Mobile" : "Chrome Desktop"
    });

    res.json({ success: true, simulated: chosen });
  });

  // Reset telemetry
  app.post("/api/analytics/reset", (_req, res) => {
    analyticsState = getInitialAnalyticsState();
    persistAnalytics();
    broadcastStats();
    res.json({ success: true, message: "Statistik penggunaan berjaya ditetapkan semula." });
  });

  // Server-Sent Events (SSE) Stream fallback for realtime dashboard
  app.get("/api/analytics/stream", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Send immediately
    res.write(`data: ${JSON.stringify(getFormattedStats())}\n\n`);

    // Stream every 3 seconds
    const interval = setInterval(() => {
      res.write(`data: ${JSON.stringify(getFormattedStats())}\n\n`);
    }, 3000);

    req.on("close", () => {
      clearInterval(interval);
    });
  });

  // Vite middleware for development or Static handling in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("{*all}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`[ePelajar Backend] Server running on http://0.0.0.0:${PORT}`);
    console.log(`[ePelajar Backend] Realtime WebSocket mounted on ws://0.0.0.0:${PORT}/ws/analytics`);
  });
}

startServer();
