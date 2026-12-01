import { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, MessageCircle, SendHorizontal, Sparkles, X } from 'lucide-react';
import { PAUTAN } from '@/data/portal';

interface Mesej {
  role: 'user' | 'model';
  text: string;
}

const CADANGAN = [
  'Macam mana nak mohon bantuan zakat?',
  'Siapa nak hubungi untuk rumah sewa?',
  'Bila peperiksaan akhir semester?',
  'Nak minta surat pengesahan pelajar',
];

const SAPAAN: Mesej = {
  role: 'model',
  text: 'Assalamualaikum & salam sejahtera! Saya Pembantu ePelajar. Tanya saya tentang borang, bantuan, jadual, takwim atau siapa yang perlu dihubungi.',
};

// Tukar teks ringkas markdown (**tebal**, pautan, senarai) kepada elemen React
function Teks({ text }: { text: string }) {
  const baris = text.split('\n');
  return (
    <>
      {baris.map((b, i) => {
        const senarai = /^\s*[-*•]\s+/.test(b);
        const isi = b.replace(/^\s*[-*•]\s+/, '');
        const bahagian = isi.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g).filter(Boolean);
        const kandungan = bahagian.map((p, j) =>
          p.startsWith('**') ? (
            <strong key={j}>{p.slice(2, -2)}</strong>
          ) : /^https?:\/\//.test(p) ? (
            <a key={j} href={p} target="_blank" rel="noopener noreferrer" className="break-all font-semibold underline">
              {p}
            </a>
          ) : (
            <span key={j}>{p}</span>
          ),
        );
        if (!b.trim()) return <div key={i} className="h-2" />;
        return senarai ? (
          <div key={i} className="flex gap-2"><span>•</span><span>{kandungan}</span></div>
        ) : (
          <p key={i}>{kandungan}</p>
        );
      })}
    </>
  );
}

export default function ChatWidget() {
  const [buka, setBuka] = useState(false);
  const [mesej, setMesej] = useState<Mesej[]>([SAPAAN]);
  const [input, setInput] = useState('');
  const [memuat, setMemuat] = useState(false);
  const bawahRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = () => setBuka(true);
    window.addEventListener('buka-pembantu', f);
    return () => window.removeEventListener('buka-pembantu', f);
  }, []);

  useEffect(() => {
    bawahRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mesej, memuat, buka]);

  const hantar = async (teks: string) => {
    const soalan = teks.trim();
    if (!soalan || memuat) return;
    const sejarah = [...mesej, { role: 'user' as const, text: soalan }];
    setMesej(sejarah);
    setInput('');
    setMemuat(true);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: sejarah.slice(1).slice(-12) }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.reply) throw new Error(data.error || 'Ralat');
      setMesej((m) => [...m, { role: 'model', text: data.reply }]);
    } catch {
      setMesej((m) => [
        ...m,
        {
          role: 'model',
          text: `Maaf, pembantu AI tidak dapat dihubungi sekarang. Untuk bantuan segera, hubungi HEP melalui WhatsApp: ${PAUTAN.whatsappHep.split('?')[0]}`,
        },
      ]);
    } finally {
      setMemuat(false);
    }
  };

  return (
    <div className="tiada-cetak">
      {!buka && (
        <button
          onClick={() => setBuka(true)}
          className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-ink-900 py-2 pl-4 pr-2 text-sm font-bold text-white shadow-2xl shadow-black/30 ring-1 ring-white/10 transition hover:scale-[1.03]"
          aria-label="Buka Pembantu ePelajar"
        >
          Ada soalan?
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700">
            <MessageCircle size={20} />
          </span>
        </button>
      )}

      {buka && (
        <div className="fixed inset-x-3 bottom-3 z-[60] flex h-[min(620px,calc(100vh-1.5rem))] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-900/10 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[400px]">
          <div className="hero-latar flex items-center justify-between px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-600"><Bot size={22} /></span>
              <div className="leading-tight">
                <p className="font-extrabold">Pembantu <span className="text-sun-400">ePelajar</span></p>
                <p className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Dikuasakan AI · 24/7
                </p>
              </div>
            </div>
            <button onClick={() => setBuka(false)} className="rounded-full p-2 hover:bg-white/10" aria-label="Tutup pembantu">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4" aria-live="polite">
            {mesej.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] space-y-1 rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user' ? 'rounded-br-md bg-brand-600 text-white' : 'rounded-bl-md border border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <Teks text={m.text} />
                </div>
              </div>
            ))}
            {memuat && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 size={14} className="animate-spin" /> Sedang menaip…
              </div>
            )}
            {mesej.length === 1 && (
              <div className="space-y-2 pt-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500"><Sparkles size={13} /> Cuba tanya:</p>
                {CADANGAN.map((c) => (
                  <button key={c} onClick={() => hantar(c)} className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-700 transition hover:border-brand-300 hover:bg-brand-50">
                    {c}
                  </button>
                ))}
              </div>
            )}
            <div ref={bawahRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              hantar(input);
            }}
            className="border-t border-slate-200 bg-white p-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-4 pr-1 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Taip soalan anda…"
                maxLength={500}
                className="flex-1 bg-transparent py-2 text-sm outline-none"
                aria-label="Soalan"
              />
              <button type="submit" disabled={memuat || !input.trim()} className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-white transition disabled:opacity-40" aria-label="Hantar">
                <SendHorizontal size={17} />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">Jawapan AI mungkin tidak tepat. Sahkan dengan pegawai HEP.</p>
          </form>
        </div>
      )}
    </div>
  );
}
