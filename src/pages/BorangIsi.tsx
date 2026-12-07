import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ClipboardList, FileUp, Loader2, Lock, Paperclip, Send, X } from 'lucide-react';
import KepalaHalaman from '@/components/KepalaHalaman';
import { borangDalaman, JENIS_FAIL, MAKS_FAIL, sahkanJawapan, type Medan } from '@/data/borangDalaman';

export const KUNCI_PERMOHONAN_SAYA = 'epelajar_permohonan_saya';

const input =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-ink-900 outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100';

const keBase64 = (f: File) =>
  new Promise<string>((ok, gagal) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(',')[1] || '');
    r.onerror = () => gagal(new Error('Gagal membaca fail'));
    r.readAsDataURL(f);
  });

export default function BorangIsi() {
  const { id = '' } = useParams();
  const def = borangDalaman(id);
  const nav = useNavigate();
  const [jawapan, setJawapan] = useState<Record<string, string>>({});
  const [fail, setFail] = useState<File | null>(null);
  const [setuju, setSetuju] = useState(false);
  const [ralat, setRalat] = useState('');
  const [menghantar, setMenghantar] = useState(false);
  const [failAktif, setFailAktif] = useState(true);

  useEffect(() => {
    if (!def?.medan.some((m) => m.jenis === 'fail')) return;
    fetch('/api/borang?config=1')
      .then((r) => r.json())
      .then((d) => setFailAktif(Boolean(d.failAktif)))
      .catch(() => setFailAktif(false));
  }, [def]);

  if (!def) return <Navigate to="/borang" replace />;

  const set = (k: string, v: string) => setJawapan((j) => ({ ...j, [k]: v }));

  const pilihFail = (f: File | null) => {
    setRalat('');
    if (!f) return setFail(null);
    if (!JENIS_FAIL.includes(f.type)) return setRalat('Jenis fail mesti PDF, JPG atau PNG.');
    if (f.size > MAKS_FAIL) return setRalat('Saiz fail melebihi 3 MB.');
    setFail(f);
  };

  const hantar = async (e: React.FormEvent) => {
    e.preventDefault();
    setRalat('');
    const semak = sahkanJawapan(def, jawapan);
    if (!semak.ok) return setRalat(semak.ralat);
    if (!setuju) return setRalat('Sila tandakan pengesahan & persetujuan.');
    setMenghantar(true);
    try {
      const r = await fetch('/api/borang', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          borang: def.id,
          jawapan: semak.data,
          setuju: true,
          ...(fail ? { fail: { nama: fail.name, jenis: fail.type, data: await keBase64(fail) } } : {}),
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.id) throw new Error(d.error || 'Permohonan gagal dihantar. Cuba lagi.');
      try {
        const lama = JSON.parse(localStorage.getItem(KUNCI_PERMOHONAN_SAYA) || '[]');
        localStorage.setItem(KUNCI_PERMOHONAN_SAYA, JSON.stringify([{ id: d.id, borang: def.tajuk, tarikh: new Date().toISOString() }, ...lama].slice(0, 15)));
      } catch {
        /* abaikan */
      }
      nav(`/permohonan/${d.id}?baru=1`);
    } catch (err) {
      setRalat((err as Error).message);
    } finally {
      setMenghantar(false);
    }
  };

  // Fungsi biasa (bukan komponen) supaya input tidak dipasang semula setiap ketikan
  const paparMedan = (m: Medan) => {
    const v = jawapan[m.id] || '';
    const label = (
      <span className="block text-sm font-bold text-slate-700">
        {m.label} {m.wajib ? <span className="text-red-500">*</span> : <span className="font-normal text-slate-400">(pilihan)</span>}
      </span>
    );
    if (m.jenis === 'fail') {
      return (
        <div>
          {label}
          {!failAktif ? (
            <p className="mt-1.5 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">Muat naik lampiran belum tersedia. Sila serahkan dokumen kepada HEP secara terus.</p>
          ) : fail ? (
            <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm">
              <Paperclip size={16} className="text-brand-600" />
              <span className="min-w-0 flex-1 truncate font-semibold">{fail.name}</span>
              <span className="text-xs text-slate-500">{(fail.size / 1024 / 1024).toFixed(2)} MB</span>
              <button type="button" onClick={() => setFail(null)} className="rounded-full p-1 hover:bg-white" aria-label="Buang fail"><X size={16} /></button>
            </div>
          ) : (
            <label className="mt-1.5 flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500 transition hover:border-brand-300 hover:bg-brand-50/40">
              <FileUp size={22} className="text-brand-600" />
              <span><b className="text-brand-700">Pilih fail</b> untuk dimuat naik</span>
              <input type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className="sr-only" onChange={(e) => pilihFail(e.target.files?.[0] || null)} />
            </label>
          )}
          {m.bantuan && failAktif && <span className="mt-1 block text-xs text-slate-500">{m.bantuan}</span>}
        </div>
      );
    }
    return (
      <label className="block">
        {label}
        {m.jenis === 'pilihan' ? (
          <select value={v} onChange={(e) => set(m.id, e.target.value)} className={input}>
            <option value="">Pilih</option>
            {m.pilihan?.map((p) => <option key={p}>{p}</option>)}
          </select>
        ) : m.jenis === 'teksPanjang' ? (
          <textarea value={v} onChange={(e) => set(m.id, e.target.value)} rows={4} maxLength={1500} className={input} placeholder={m.placeholder} />
        ) : (
          <input
            value={v}
            onChange={(e) => set(m.id, e.target.value)}
            type={m.jenis === 'tarikh' ? 'date' : 'text'}
            inputMode={m.jenis === 'telefon' ? 'tel' : m.jenis === 'ic' || m.jenis === 'wang' ? 'numeric' : undefined}
            className={`${input} ${m.id === 'nama' || m.id === 'matrik' ? 'uppercase' : ''}`}
            placeholder={m.placeholder}
          />
        )}
        {m.bantuan && <span className="mt-1 block text-xs font-normal text-slate-500">{m.bantuan}</span>}
      </label>
    );
  };

  return (
    <>
      <KepalaHalaman ikon={ClipboardList} tajuk={def.tajuk} sub={def.keterangan} />
      <section className="kontena max-w-3xl pt-10">
        {def.ditutup ? (
          <div className="kad p-6 sm:p-8">
            <div className="flex gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
              <Lock size={24} className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <p className="text-base font-extrabold">Permohonan ditutup buat sementara waktu</p>
                <p className="mt-1 text-sm leading-relaxed">{def.ditutup}</p>
                <p className="mt-3 text-sm">Sila semak semula portal ini atau ikuti channel Telegram HEP untuk makluman pembukaan permohonan.</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/borang" className="btn-garis">Kembali ke Borang & Dokumen</Link>
              <a href="https://t.me/hepkkkulim" target="_blank" rel="noopener noreferrer" className="btn-pejal"><Send size={16} /> Ikuti Channel HEP</a>
            </div>
          </div>
        ) : (
        <form onSubmit={hantar} className="kad space-y-5 p-6 sm:p-8" noValidate>
          {def.medan.map((m) => <div key={m.id}>{paparMedan(m)}</div>)}

          <label className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <input type="checkbox" checked={setuju} onChange={(e) => setSetuju(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" />
            <span>Saya mengesahkan maklumat di atas adalah benar dan bersetuju maklumat ini digunakan oleh Unit Pembangunan Pelajar, Kolej Komuniti Kulim untuk memproses permohonan ini. Data dipadam secara automatik selepas 1 tahun.</span>
          </label>

          {ralat && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{ralat}</p>}

          <button type="submit" disabled={menghantar} className="btn-pejal w-full !py-3.5 text-base disabled:opacity-60">
            {menghantar ? <><Loader2 size={18} className="animate-spin" /> Menghantar…</> : 'Hantar Permohonan'}
          </button>
          <p className="text-center text-xs text-slate-500">
            Selepas dihantar, anda akan mendapat pautan untuk menyemak status. <Link to="/borang" className="font-bold text-brand-700">Kembali ke Borang & Dokumen</Link>
          </p>
        </form>
        )}
      </section>
    </>
  );
}
