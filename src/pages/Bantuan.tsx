import { Link } from 'react-router-dom';
import { Bot, ClipboardCheck, ExternalLink, HeartHandshake, MessageCircle, Send, UserCheck } from 'lucide-react';
import { PAUTAN } from '@/data/portal';
import KepalaHalaman from '@/components/KepalaHalaman';

export default function Bantuan() {
  return (
    <>
      <KepalaHalaman ikon={HeartHandshake} tajuk="Bantuan, Kaunseling & Aduan" sub="Kami sedia membantu anda melalui saluran rasmi Unit Pembangunan Pelajar." />

      <section className="kontena grid gap-5 pt-10 md:grid-cols-2 lg:grid-cols-3">
        {[
          { ikon: UserCheck, lencana: 'HEP', tajuk: 'Hal Ehwal Pelajar', sub: 'Hubungi pegawai pembangunan untuk bantuan kebajikan, disiplin & urusan pelajar.', url: PAUTAN.whatsappHep, cta: 'WhatsApp HEP', warna: 'bg-emerald-500 hover:bg-emerald-600' },
          { ikon: HeartHandshake, lencana: 'Bimbingan', tajuk: 'Kaunseling', sub: 'Dapatkan bimbingan dan khidmat nasihat profesional untuk kesejahteraan anda.', url: PAUTAN.whatsappKaunseling, cta: 'Janji Temu WhatsApp', warna: 'bg-brand-600 hover:bg-brand-700' },
        ].map((k) => (
          <article key={k.tajuk} className="kad flex flex-col p-7">
            <div className="flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><k.ikon size={24} /></span>
              <span className="lencana border-slate-200 bg-slate-50 text-slate-500">{k.lencana}</span>
            </div>
            <h2 className="mt-5 text-xl font-extrabold text-ink-900">{k.tajuk}</h2>
            <p className="mt-2 flex-1 text-sm text-slate-500">{k.sub}</p>
            <a href={k.url} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition ${k.warna}`}>
              <MessageCircle size={17} /> {k.cta}
            </a>
          </article>
        ))}
        <article className="kad flex flex-col p-7 md:col-span-2 lg:col-span-1">
          <div className="flex items-start justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-sky-50 text-sky-600"><Send size={22} /></span>
            <span className="lencana border-slate-200 bg-slate-50 text-slate-500">Ikut bidang</span>
          </div>
          <h2 className="mt-5 text-xl font-extrabold text-ink-900">Telegram Penyelaras</h2>
          <p className="mt-2 flex-1 text-sm text-slate-500">Sukan & insurans, disiplin, rumah sewa, bantuan kewangan, OKU, bakat seni dan JPP.</p>
          <Link to="/direktori" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600">
            Lihat Direktori
          </Link>
        </article>
      </section>

      <section className="kontena pt-8">
        <div className="hero-latar relative overflow-hidden rounded-3xl p-8 text-white sm:p-12">
          <div className="relative z-10 max-w-2xl">
            <span className="lencana border-white/20 bg-white/10 text-white/90"><ClipboardCheck size={13} className="text-sun-400" /> Sistem Aduan Rasmi</span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Borang Aduan</h2>
            <p className="mt-3 text-slate-300">Mempunyai masalah fasiliti atau akademik? Suarakan aduan anda secara rasmi untuk tindakan segera.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={PAUTAN.aduan} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-ink-900 hover:bg-slate-100">
                Buka Borang Aduan <ExternalLink size={16} />
              </a>
              <button onClick={() => window.dispatchEvent(new Event('buka-pembantu'))} className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold ring-1 ring-white/30 hover:bg-white/10">
                <Bot size={17} /> Tanya Pembantu AI
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
