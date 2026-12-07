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
| `GEMINI_MODEL` | Tidak | Model pilihan (dicuba dahulu). Lalai: rantaian `gemini-3.5-flash-lite` → `gemini-3.6-flash` → `gemini-3.8-flash` jika sibuk. |
| `EMEL_PENGIRIM` | Untuk emel surat | Alamat Gmail pengirim surat pengesahan (cth. akaun rasmi HEP). |
| `EMEL_APP_PASSWORD` | Untuk emel surat | App Password 16 aksara dari myaccount.google.com/apppasswords (perlu 2-Step Verification). |
| `EMEL_NAMA` | Tidak | Nama paparan pengirim. Lalai: `Unit Pembangunan Pelajar KK Kulim`. |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | Ya (surat) | Diisi automatik bila Upstash Redis disambung melalui Vercel Marketplace. |
| `ADMIN_PASSWORD` | Ya (surat) | Kata laluan halaman staf `#/admin` (minimum 8 aksara). |
| `SURAT_RUJ_AWALAN` | Tidak | Lalai `KKKU/PELJ/600-1/17 JLD 5`. |
| `SURAT_RUJ_MULA` | Tidak | Nombor rujukan pertama, lalai `29`. |
| `SURAT_PENANDATANGAN_NAMA` / `_JAWATAN` | Tidak | Lalai `KHAIRULANWAR BIN HARUN` / `Pegawai Pembangunan Pelajar`. |
| `TELEGRAM_BOT_TOKEN` | Tidak | Token bot daripada @BotFather (Secret). |
| `TELEGRAM_CHANNEL` | Tidak | Channel hebahan, cth. `@hepkkkulim`. Bot mesti admin dengan kebenaran Post Messages. |
| `SITE_URL` | Tidak | Domain untuk kod QR, cth. `https://epelajarkkkulim.vercel.app`. |

## Surat Pengesahan Pelajar

Pelajar mohon di `#/surat-pengesahan` → staf HEP luluskan di `#/admin` → pelajar muat turun PDF di `#/surat/<id>`.
Pihak luar imbas kod QR → `#/sahkan/<id>`. PDF dijana di server (`api/_lib/pdf-surat.ts`); imej tandatangan tidak dihidangkan sebagai fail awam.
Rekod dipadam automatik selepas 1 tahun.

## Pembangunan

```bash
bun install
bun run dev        # UI sahaja (Pembantu AI & proksi Sheets perlukan `vercel dev`)
bun run build
```

## Hebahan & Telegram

Staf urus hebahan di `#/admin` → tab **Hebahan & Aktiviti** (disimpan di Redis). Hebahan dipaparkan di portal,
dimasukkan ke konteks chatbot, dan boleh dihantar ke channel Telegram (suntingan/padam turut dikemas kini di channel).
Tab **Telegram** menyemak token/channel dan mendaftar webhook bot (`/api/telegram`) untuk soal jawab pelajar.

## Borang dalam portal

`src/data/borangDalaman.ts` mentakrif borang (Bantuan Zakat, Kad Matrik, Pelepasan Kuliah) — medan disalin daripada Google Form asal.
Pelajar isi di `#/borang/<id>`, semak status di `#/permohonan/<id>`. Staf urus di `#/admin` → tab **Borang**.
Notifikasi Telegram dihantar kepada staf berdaftar (tab **Telegram** → *Daftar Telegram Saya untuk Notifikasi*).
Lampiran pelajar (≤3 MB) disimpan sebagai dokumen Telegram dalam chat staf (file_id disimpan di Redis).
