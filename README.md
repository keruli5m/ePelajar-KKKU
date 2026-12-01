# ePelajar KK Kulim

Portal Hal Ehwal Pelajar Kolej Komuniti Kulim — React 19 + Vite + Tailwind CSS v4, dihos di Vercel.

## Struktur

```
src/
  data/portal.ts     ← borang, direktori, hebahan tetap, topik Hab Informasi, pautan
  data/akademik.ts   ← jadual waktu 8 kelas & takwim Sesi I 2026/2027
  pages/             ← Utama, Borang, Jadual, Aktiviti, Direktori, Kalkulator, Bantuan
  components/        ← Header, Footer, ChatWidget, HabInformasi, dll.
api/
  chat.ts            ← Pembantu AI (Gemini) — kunci API kekal di server
  sheet.ts           ← proksi CSV Google Sheets (hebahan & aktiviti)
public/jadual/       ← PDF jadual waktu rasmi
```

Kebanyakan kemas kini kandungan hanya perlu dibuat dalam `src/data/`.
Hebahan & aktiviti baharu ditambah melalui Google Sheets terbitan (tiada perlu deploy semula).

## Pembolehubah persekitaran (Vercel → Settings → Environment Variables)

| Nama | Wajib | Keterangan |
|---|---|---|
| `GEMINI_API_KEY` | Ya (untuk Pembantu AI) | Kunci Google AI Studio. **Jangan** letak awalan `VITE_`. |
| `GEMINI_MODEL` | Tidak | Lalai `gemini-3-flash-preview`. |

## Pembangunan

```bash
bun install
bun run dev        # UI sahaja (Pembantu AI & proksi Sheets perlukan `vercel dev`)
bun run build
```
