import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, FileBadge, Loader2, ShieldCheck, Clock } from 'lucide-react';
import KepalaHalaman from '@/components/KepalaHalaman';
import { BULAN, PROGRAM, formatIC, sahkanButiran } from '@/data/surat';

export const KUNCI_SURAT_SAYA = 'epelajar_surat_saya';

export const bacaSuratSaya = (): { id: string; nama: string; tarikh: string }[] => {
  try {
    return JSON.parse(localStorage.getItem(KUNCI_SURAT_SAYA) || '[]');
  } catch {
    return [];
  }
};

const tahunIni = new Date().getFullYear();
const TAHUN = [tahunIni, tahunIni + 1, tahunIni + 2, tahunIni + 3];

const input =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-ink-900 outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100';
const label = 'block text-sm font-bold text-slate-700';

export default function SuratMohon() {
  const nav = useNavigate();
  const [b, setB] = useState({
    nama: '', ic: '', matrik: '', program: PROGRAM[0], programLain: '', semester: '', bulan: '', tahun: '', telefon: '', emel: '', tujuan: '', setuju: false,
  });
  const [ralat, setRalat] = useState('');
  const [menghantar, setMenghantar] = useState(false);
  const lain = b.program === 'LAIN';
  const set = (k: keyof typeof b) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setB((x) => ({ ...x, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));
  const saya = bacaSuratSaya();

  const hantar = async (e: React.FormEvent) => {
    e.preventDefault();
    setRalat('');
    const butiran = {
      nama: b.nama,
      ic: b.ic,
      matrik: b.matrik,
      program: lain ? b.programLain : b.program,
      semester: Number(b.semester),
      tamat: b.bulan && b.tahun ? `${b.bulan} ${b.tahun}` : '',
      telefon: b.telefon,
      emel: b.emel,
      tujuan: b.tujuan,
    };
    const semak = sahkanButiran(butiran);
    if (!semak.ok) return setRalat(semak.ralat);
    if (!b.setuju) return setRalat('Sila tandakan persetujuan penggunaan data peribadi.');
    setMenghantar(true);
    try {
      const r = await fetch('/api/surat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...butiran, setuju: true }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.id) throw new Error(d.error || 'Permohonan gagal dihantar. Cuba lagi.');
      try {
        localStorage.setItem(KUNCI_SURAT_SAYA, JSON.stringify([{ id: d.id, nama: semak.data.nama, tarikh: new Date().toISOString() }, ...saya].slice(0, 10)));
      } catch {
        /* abaikan */
      }
      nav(`/surat/${d.id}?baru=1`);
    } catch (err) {
      setRalat((err as Error).message);
    } finally {
      setMenghantar(false);
    }
  };

  return (
    <>
      <KepalaHalaman ikon={FileBadge} tajuk="Surat Pengesahan Pelajar" sub="Mohon dalam talian. Selepas disemak dan diluluskan oleh Unit Pembangunan Pelajar, surat rasmi boleh dimuat turun terus dalam format PDF." />

      <section className="kontena grid grid-cols-1 gap-6 pt-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <form onSubmit={hantar} className="kad space-y-5 p-6 sm:p-8" noValidate>
          <div>
            <h2 className="text-lg font-extrabold text-ink-900">Butiran Pelajar</h2>
            <p className="text-sm text-slate-500">Isi seperti dalam kad pengenalan. Maklumat ini akan dicetak pada surat.</p>
          </div>

          <label className={label}>Nama penuh
            <input value={b.nama} onChange={set('nama')} className={`${input} uppercase`} placeholder="NAMA SEPERTI DALAM MYKAD" autoComplete="name" required />
          </label>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className={label}>No. kad pengenalan
              <input value={b.ic} onChange={(e) => setB((x) => ({ ...x, ic: formatIC(e.target.value) }))} className={input} placeholder="000000-00-0000" inputMode="numeric" required />
            </label>
            <label className={label}>No. matrik
              <input value={b.matrik} onChange={set('matrik')} className={`${input} uppercase`} placeholder="cth: 12SMP24F1001" required />
            </label>
          </div>

          <label className={label}>Program
            <select value={b.program} onChange={set('program')} className={input}>
              {PROGRAM.map((p) => <option key={p} value={p}>{p}</option>)}
              <option value="LAIN">Lain-lain…</option>
            </select>
          </label>
          {lain && (
            <label className={label}>Nama program
              <input value={b.programLain} onChange={set('programLain')} className={`${input} uppercase`} placeholder="NAMA PROGRAM PENUH" />
            </label>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <label className={label}>Semester semasa
              <select value={b.semester} onChange={set('semester')} className={input} required>
                <option value="">Pilih</option>
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>Semester {n}</option>)}
              </select>
            </label>
            <label className={label}>Tamat pengajian (bulan)
              <select value={b.bulan} onChange={set('bulan')} className={input} required>
                <option value="">Bulan</option>
                {BULAN.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label className={label}>Tahun
              <select value={b.tahun} onChange={set('tahun')} className={input} required>
                <option value="">Tahun</option>
                {TAHUN.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className={label}>No. telefon
              <input value={b.telefon} onChange={set('telefon')} className={input} placeholder="cth: 012-345 6789" inputMode="tel" autoComplete="tel" required />
              <span className="mt-1 block text-xs font-normal text-slate-500">Staf HEP akan menghubungi jika ada pembetulan.</span>
            </label>
            <label className={label}>Emel
              <input type="email" value={b.emel} onChange={set('emel')} className={input} placeholder="cth: nama@gmail.com" inputMode="email" autoComplete="email" maxLength={100} required />
              <span className="mt-1 block text-xs font-normal text-slate-500">Surat PDF akan dihantar ke emel ini selepas diluluskan. Pastikan ejaan betul.</span>
            </label>
            <label className={`${label} sm:col-span-2`}>Tujuan surat
              <input value={b.tujuan} onChange={set('tujuan')} className={input} placeholder="cth: Urusan bank / biasiswa / majikan" maxLength={200} required />
            </label>
          </div>

          <label className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <input type="checkbox" checked={b.setuju} onChange={set('setuju')} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" />
            <span>Saya mengesahkan maklumat di atas adalah benar dan bersetuju maklumat ini digunakan oleh Kolej Komuniti Kulim untuk menyediakan surat pengesahan. Data akan dipadam secara automatik selepas 1 tahun.</span>
          </label>

          {ralat && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{ralat}</p>}

          <button type="submit" disabled={menghantar} className="btn-pejal w-full !py-3.5 text-base disabled:opacity-60">
            {menghantar ? <><Loader2 size={18} className="animate-spin" /> Menghantar…</> : 'Hantar Permohonan'}
          </button>
        </form>

        <aside className="space-y-5">
          <div className="kad p-6">
            <h3 className="font-extrabold text-ink-900">Bagaimana ia berfungsi</h3>
            <ol className="mt-4 space-y-4 text-sm text-slate-600">
              {[
                [FileBadge, 'Isi borang & hantar. Anda akan dapat pautan semakan status.'],
                [Clock, 'Staf HEP menyemak maklumat anda (biasanya dalam hari bekerja).'],
                [CheckCircle2, 'Bila diluluskan, surat PDF rasmi dihantar ke emel anda — boleh juga dimuat turun dari pautan semakan.'],
                [ShieldCheck, 'Surat mempunyai kod QR — pihak luar boleh imbas untuk sahkan kesahihannya.'],
              ].map(([I, t], i) => {
                const Ikon = I as typeof FileBadge;
                return (
                  <li key={i} className="flex gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><Ikon size={16} /></span>
                    <span className="pt-1">{t as string}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          {saya.length > 0 && (
            <div className="kad p-6">
              <h3 className="font-extrabold text-ink-900">Permohonan saya</h3>
              <p className="text-xs text-slate-500">Disimpan dalam pelayar ini sahaja.</p>
              <ul className="mt-3 divide-y divide-slate-100">
                {saya.map((s) => (
                  <li key={s.id}>
                    <Link to={`/surat/${s.id}`} className="flex items-center justify-between gap-2 py-3 text-sm hover:text-brand-700">
                      <span className="min-w-0">
                        <span className="block truncate font-bold">{s.nama}</span>
                        <span className="block text-xs text-slate-500">{new Date(s.tarikh).toLocaleDateString('ms-MY')}</span>
                      </span>
                      <ChevronRight size={16} className="shrink-0 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </>
  );
}
