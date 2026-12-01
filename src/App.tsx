import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import Utama from '@/pages/Utama';
import BorangPage from '@/pages/Borang';
import Jadual from '@/pages/Jadual';
import AktivitiPage from '@/pages/Aktiviti';
import Direktori from '@/pages/Direktori';
import Kalkulator from '@/pages/Kalkulator';
import Bantuan from '@/pages/Bantuan';
import SuratMohon from '@/pages/SuratMohon';
import SuratStatus from '@/pages/SuratStatus';
import SuratSahkan from '@/pages/SuratSahkan';
import Admin from '@/pages/Admin';
import BorangIsi from '@/pages/BorangIsi';
import PermohonanStatus from '@/pages/PermohonanStatus';
import { rekodPaparan } from '@/lib/statistik';

function SkrolAtas() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (!search.includes('ke=')) window.scrollTo({ top: 0 });
  }, [pathname, search]);
  useEffect(() => {
    rekodPaparan(pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <SkrolAtas />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Utama />} />
            <Route path="/borang" element={<BorangPage />} />
            <Route path="/jadual" element={<Jadual />} />
            <Route path="/aktiviti" element={<AktivitiPage />} />
            <Route path="/direktori" element={<Direktori />} />
            <Route path="/kalkulator" element={<Kalkulator />} />
            <Route path="/bantuan" element={<Bantuan />} />
            <Route path="/surat-pengesahan" element={<SuratMohon />} />
            <Route path="/surat/:id" element={<SuratStatus />} />
            <Route path="/sahkan/:id" element={<SuratSahkan />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/borang/:id" element={<BorangIsi />} />
            <Route path="/permohonan/:id" element={<PermohonanStatus />} />
            {/* Pautan lama */}
            <Route path="/akademik" element={<Navigate to="/jadual" replace />} />
            <Route path="/papan-kenyataan" element={<Navigate to="/aktiviti" replace />} />
            <Route path="/penggunaan" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <ChatWidget />
    </HashRouter>
  );
}
