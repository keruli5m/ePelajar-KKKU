import { useParams } from 'react-router-dom';
import { BadgeCheck, Loader2, ShieldAlert, ShieldCheck } from 'lucide-react';
import { tarikhMelayu } from '@/data/surat';
import { useSurat } from '@/pages/SuratStatus';

// Halaman awam untuk pihak luar mengimbas kod QR pada surat
export default function SuratSahkan() {
  const { id } = useParams();
  const { data, ralat, memuat } = useSurat(id);
  const sah = data?.status === 'LULUS';

  return (
    <section className="kontena max-w-2xl py-12 sm:py-16">
      <div className="mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Semakan Kesahihan Surat</p>
        <h1 className="mt-1 text-2xl font-extrabold text-ink-900 sm:text-3xl">Surat Pengesahan Pelajar</h1>
        <p className="mt-1 text-sm text-slate-500">Kolej Komuniti Kulim · Unit Pembangunan Pelajar</p>
      </div>

      {memuat && <div className="kad grid place-items-center p-16 text-slate-500"><Loader2 className="animate-spin" /></div>}

      {!memuat && (ralat || !sah) && (
        <div className="kad border-t-4 border-t-red-500 p-8 text-center">
          <ShieldAlert size={48} className="mx-auto text-red-500" />
          <p className="mt-4 text-xl font-extrabold text-ink-900">Surat tidak dapat disahkan</p>
          <p className="mt-2 text-sm text-slate-600">
            {data && data.status !== 'LULUS'
              ? 'Permohonan ini belum diluluskan, jadi tiada surat rasmi dikeluarkan.'
              : 'Rekod tidak dijumpai. Surat ini mungkin palsu, atau rekod telah tamat tempoh (disimpan 1 tahun).'}
          </p>
          <p className="mt-4 text-xs text-slate-500">Untuk pengesahan lanjut, hubungi Kolej Komuniti Kulim di 04-4900412.</p>
        </div>
      )}

      {!memuat && sah && data && (
        <div className="kad overflow-hidden border-t-4 border-t-emerald-500">
          <div className="flex items-center gap-4 bg-emerald-50 p-6">
            <ShieldCheck size={44} className="shrink-0 text-emerald-600" />
            <div>
              <p className="text-xl font-extrabold text-emerald-800">Surat ini SAH</p>
              <p className="text-sm text-emerald-700">Dikeluarkan oleh Kolej Komuniti Kulim melalui sistem ePelajar.</p>
            </div>
          </div>
          <dl className="divide-y divide-slate-100 text-sm">
            {[
              ['No. rujukan', data.ruj],
              ['Tarikh surat', data.tarikhSurat ? tarikhMelayu(data.tarikhSurat) : '—'],
              ['Nama pelajar', data.nama],
              ['No. kad pengenalan', data.icBertopeng],
              ['Program', data.program],
              ['Semester', `Semester ${data.semester} (tamat ${data.tamat})`],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[140px_minmax(0,1fr)] gap-3 px-6 py-3 sm:grid-cols-[180px_minmax(0,1fr)]">
                <dt className="text-slate-500">{k}</dt>
                <dd className="font-bold text-ink-900">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="flex items-start gap-2 border-t border-slate-100 bg-slate-50 px-6 py-4 text-xs text-slate-500">
            <BadgeCheck size={15} className="mt-0.5 shrink-0 text-emerald-600" />
            Pastikan butiran di atas sama dengan surat yang anda terima. No. kad pengenalan dipaparkan separa untuk melindungi privasi pelajar.
          </p>
        </div>
      )}
    </section>
  );
}
