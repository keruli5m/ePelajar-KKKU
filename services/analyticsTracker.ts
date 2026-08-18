import { UsageAnalyticsStats, RealtimeEvent } from '../types';

class AnalyticsTracker {
  private sessionId: string;
  private socket: WebSocket | null = null;
  private subscribers: Set<(stats: UsageAnalyticsStats) => void> = new Set();
  private isWsConnecting: boolean = false;
  private pingInterval: any = null;
  private fallbackInterval: any = null;
  private eventSource: EventSource | null = null;

  constructor() {
    this.sessionId = this.getOrCreateSessionId();
    this.initHeartbeat();
  }

  private getOrCreateSessionId(): string {
    try {
      let id = sessionStorage.getItem('kk_session_id');
      if (!id) {
        id = `sess-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
        sessionStorage.setItem('kk_session_id', id);
      }
      return id;
    } catch {
      return `sess-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    }
  }

  public getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width <= 1024) return 'tablet';
    return 'desktop';
  }

  public getBrowserName(): string {
    const ua = navigator.userAgent;
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('SamsungBrowser')) return 'Samsung Internet';
    if (ua.includes('Opera') || ua.includes('OPR')) return 'Opera';
    if (ua.includes('Edge') || ua.includes('Edg')) return 'Microsoft Edge';
    if (ua.includes('Chrome')) return 'Google Chrome';
    if (ua.includes('Safari')) return 'Safari';
    return 'Web Browser';
  }

  private initHeartbeat() {
    // Initial ping via HTTP
    this.sendHttpPing(window.location.hash || window.location.pathname);

    // Heartbeat every 20s
    if (typeof window !== 'undefined') {
      this.pingInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
          this.socket.send(JSON.stringify({
            type: 'PING',
            sessionId: this.sessionId,
            path: window.location.hash || window.location.pathname,
            deviceType: this.getDeviceType()
          }));
        } else {
          this.sendHttpPing(window.location.hash || window.location.pathname);
        }
      }, 20000);

      // Unload beacon
      window.addEventListener('beforeunload', () => {
        try {
          if (navigator.sendBeacon) {
            navigator.sendBeacon('/api/analytics/ping', JSON.stringify({
              sessionId: this.sessionId,
              path: window.location.hash || window.location.pathname,
              deviceType: this.getDeviceType()
            }));
          }
        } catch {
          // ignore
        }
      });
    }
  }

  private async sendHttpPing(currentPath: string) {
    try {
      await fetch('/api/analytics/ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: this.sessionId,
          path: currentPath,
          deviceType: this.getDeviceType(),
          browser: this.getBrowserName()
        })
      });
    } catch {
      // offline or dev mode fallback
    }
  }

  public trackPageView(path: string, label?: string) {
    this.trackEvent({
      type: 'page_view',
      label: label || `Paparan Halaman: ${path}`,
      path,
      details: `Navigasi ke ${path}`
    });
  }

  public trackTimetableView(className: string) {
    this.trackEvent({
      type: 'timetable_view',
      label: `Semakan Jadual: ${className}`,
      path: '/akademik',
      details: `Melihat jadual waktu ${className} (Sesi I 2026/2027)`
    });
  }

  public trackEvent(event: Partial<RealtimeEvent>) {
    const payload = {
      sessionId: this.sessionId,
      type: event.type || 'general_action',
      label: event.label || 'Tindakan Pengguna',
      details: event.details || '',
      path: event.path || (window.location.hash || window.location.pathname),
      deviceType: this.getDeviceType(),
      browser: this.getBrowserName(),
      timestamp: new Date().toLocaleTimeString('ms-MY')
    };

    // If socket is open, send via WebSocket
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({
        type: 'EVENT',
        event: payload
      }));
    } else {
      // Otherwise HTTP POST
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    }
  }

  public async fetchStats(): Promise<UsageAnalyticsStats | null> {
    try {
      const res = await fetch('/api/analytics/stats');
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Could not fetch stats via HTTP:', e);
    }
    return null;
  }

  public async simulateActivity(): Promise<boolean> {
    try {
      const res = await fetch('/api/analytics/simulate', { method: 'POST' });
      return res.ok;
    } catch {
      return false;
    }
  }

  public async resetStats(): Promise<boolean> {
    try {
      const res = await fetch('/api/analytics/reset', { method: 'POST' });
      return res.ok;
    } catch {
      return false;
    }
  }

  public subscribeToRealtimeStats(onUpdate: (stats: UsageAnalyticsStats) => void): () => void {
    this.subscribers.add(onUpdate);

    // Provide cached snapshot if available
    try {
      const cached = localStorage.getItem('epelajar_analytics_cache');
      if (cached) {
        onUpdate(JSON.parse(cached));
      }
    } catch {}

    // Immediately fetch fresh snapshot from backend
    this.fetchStats().then((data) => {
      if (data) {
        this.notifySubscribers(data);
      }
    });

    // Connect WebSocket if not yet connected
    this.connectWebSocket();

    // Return cleanup function
    return () => {
      this.subscribers.delete(onUpdate);
      if (this.subscribers.size === 0) {
        if (this.socket) {
          this.socket.close();
          this.socket = null;
        }
        if (this.eventSource) {
          this.eventSource.close();
          this.eventSource = null;
        }
        if (this.fallbackInterval) {
          clearInterval(this.fallbackInterval);
          this.fallbackInterval = null;
        }
      }
    };
  }

  private connectWebSocket() {
    if (typeof window === 'undefined' || this.isWsConnecting || (this.socket && this.socket.readyState === WebSocket.OPEN)) {
      return;
    }

    this.isWsConnecting = true;
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/analytics`;

    try {
      this.socket = new WebSocket(wsUrl);

      this.socket.onopen = () => {
        this.isWsConnecting = false;
        // Identify ourselves
        this.socket?.send(JSON.stringify({
          type: 'PING',
          sessionId: this.sessionId,
          path: window.location.hash || window.location.pathname,
          deviceType: this.getDeviceType()
        }));
      };

      this.socket.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if ((msg.type === 'INITIAL_STATS' || msg.type === 'METRICS_UPDATE') && msg.data) {
            this.notifySubscribers(msg.data);
          }
        } catch (e) {
          console.error('Error parsing WS message:', e);
        }
      };

      this.socket.onerror = () => {
        this.isWsConnecting = false;
        this.fallbackToPollingOrSSE();
      };

      this.socket.onclose = () => {
        this.isWsConnecting = false;
        this.socket = null;
        // Reconnect after 5 seconds if we have active subscribers
        if (this.subscribers.size > 0) {
          setTimeout(() => this.connectWebSocket(), 5000);
        }
      };
    } catch {
      this.isWsConnecting = false;
      this.fallbackToPollingOrSSE();
    }
  }

  private fallbackToPollingOrSSE() {
    if (this.fallbackInterval || this.eventSource) return;

    if (typeof EventSource !== 'undefined') {
      try {
        this.eventSource = new EventSource('/api/analytics/stream');
        this.eventSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            this.notifySubscribers(data);
          } catch {}
        };
        this.eventSource.onerror = () => {
          this.eventSource?.close();
          this.eventSource = null;
          this.startPollingFallback();
        };
        return;
      } catch {}
    }

    this.startPollingFallback();
  }

  private startPollingFallback() {
    if (this.fallbackInterval) return;
    this.fallbackInterval = setInterval(async () => {
      const data = await this.fetchStats();
      if (data) this.notifySubscribers(data);
    }, 4000);
  }

  private notifySubscribers(stats: UsageAnalyticsStats) {
    try {
      localStorage.setItem('epelajar_analytics_cache', JSON.stringify(stats));
    } catch {}

    for (const sub of this.subscribers) {
      try {
        sub(stats);
      } catch (err) {
        console.error('Error notifying analytics subscriber:', err);
      }
    }
  }
}

export const analyticsTracker = new AnalyticsTracker();
