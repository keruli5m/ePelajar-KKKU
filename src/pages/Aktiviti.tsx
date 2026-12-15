import { useEffect, useState } from 'react';
import { CalendarDays, Clock, MapPin, Megaphone, RefreshCw, Send } from 'lucide-react';
import { useKandungan } from '@/lib/data';
import type { Aktiviti, Hebahan } from '@/data/portal';
import KepalaHalaman from '@/components/KepalaHalaman';
import TajukSeksyen from '@/components/TajukSeksyen';
import Modal from '@/components/Modal';
import TakwimHep from '@/components/TakwimHep';
import { useLocation } from 'react-router-dom';

export default function AktivitiPage() {
  const { hebahan, aktiviti, memuat, muatSemula, telegram } = useKandungan();
  const [pilihH, setPilihH] = useState<Hebahan | null>(null);
  const [pilihA, setPilihA] = useState<Aktiviti | null>(null);
  const { search } = useLocation();
  useEffect(() => {
    if (new URLSearchParams(search).get('ke') === 'takwim') setTimeout(() => document.getElementById('takwim-hep')?.scrollIntoView({ behavior: 'smooth' }), 100);
  }, [search]);

  return (
    <>
      <KepalaHalaman ikon={CalendarDays} tajuk="Aktiviti & Hebahan" sub="Program, aktiviti dan hebahan rasmi pelajar Kolej Komuniti Kulim.">
        <div className="mt-6 flex flex-wrap gap-2">
          {telegram?.channel && (
            <a href={telegram.channel} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-4 py-2 text-sm font-bold text-white hover:brightness-110">
              <Send size={15} /> Dapatkan notifikasi di Telegram
            </a>
          )}
          <button onClick={muatSemula} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20">
            <RefreshCw size={15} className={memuat ? 'animate-spin' : ''} /> Muat semula
          </button>
        </div>
      </KepalaHalaman>

      <section className="kontena pt-10">
        <TajukSeksyen ikon={CalendarDays} tajuk="Aktiviti & Program" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {aktiviti.map((a) => (
            <button key={a.id} onClick={() => setPilihA(a)} className="kad group flex flex-col overflow-hidden text-left transition hover:shadow-xl">
              <div className="hero-latar px-5 py-4 text-white">
                <p className="flex items-center gap-1.5 text-xs font-bold text-sun-400"><CalendarDays size={13} /> {a.tarikh || 'Tarikh akan dimaklumkan'}</p>
                <h3 className="mt-1 line-clamp-2 font-extrabold leading-snug">{a.tajuk}</h3>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="line-clamp-3 flex-1 text-sm text-slate-500">{a.keterangan}</p>
                <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <p className="flex items-center gap-1.5"><Clock size={13} className="text-brand-500" /> {a.masa}</p>
                  <p className="flex items-center gap-1.5"><MapPin size={13} className="text-brand-500" /> {a.lokasi}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
        {aktiviti.length === 0 && <div className="kad p-10 text-center text-sm text-slate-500">Tiada aktiviti dijadualkan buat masa ini.</div>}
      </section>

      <TakwimHep />

      <section className="kontena pt-16">
        <TajukSeksyen ikon={Megaphone} tajuk="Papan Kenyataan" />
        <div className="kad divide-y divide-slate-100">
          {hebahan.map((h) => (
            <button key={h.id} onClick={() => setPilihH(h)} className="flex w-full flex-col gap-1 p-5 text-left transition hover:bg-slate-50 sm:flex-row sm:items-center sm:gap-5">
              <span className="w-44 shrink-0 text-xs font-bold text-brand-700">{h.tarikh || '—'}</span>
              <span className="flex-1 font-bold text-ink-900">{h.tajuk}</span>
              <span className="lencana w-fit border-slate-200 bg-slate-50 text-slate-500">{h.kategori}</span>
            </button>
          ))}
          {hebahan.length === 0 && <p className="p-10 text-center text-sm text-slate-500">Tiada hebahan buat masa ini.</p>}
        </div>
      </section>

      {pilihH && (
        <Modal tajuk={pilihH.tajuk} onTutup={() => setPilihH(null)} lencana={<span className="lencana border-brand-200 bg-brand-50 text-brand-700">{pilihH.kategori}</span>}>
          <p className="mb-4 text-sm font-semibold text-slate-500">{pilihH.tarikh}</p>
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">{pilihH.kandungan || 'Tiada butiran tambahan.'}</p>
        </Modal>
      )}
      {pilihA && (
        <Modal tajuk={pilihA.tajuk} onTutup={() => setPilihA(null)} lencana={<span className="lencana border-amber-200 bg-amber-50 text-amber-700">AKTIVITI</span>}>
          <div className="mb-5 grid gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="flex items-center gap-2"><CalendarDays size={15} className="text-brand-500" /> {pilihA.tarikh || 'Akan dimaklumkan'}</p>
            <p className="flex items-center gap-2"><Clock size={15} className="text-brand-500" /> {pilihA.masa}</p>
            <p className="flex items-center gap-2"><MapPin size={15} className="text-brand-500" /> {pilihA.lokasi}</p>
          </div>
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">{pilihA.keterangan || 'Tiada butiran tambahan.'}</p>
        </Modal>
      )}
    </>
  );
}
