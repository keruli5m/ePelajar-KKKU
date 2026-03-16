import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { 
  collection, addDoc, updateDoc, deleteDoc, 
  doc, onSnapshot, query, orderBy 
} from 'firebase/firestore';
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, User } from 'firebase/auth';
import { Trash2, Pencil, Plus, LogOut, X, Check } from 'lucide-react';

const ADMIN_EMAILS = ['GANTI_DENGAN_EMAIL_ADMIN'];

const auth = getAuth();
const provider = new GoogleAuthProvider();

const AdminPanel: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'hebahan' | 'aktiviti'>('hebahan');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    const unsubAuth = auth.onAuthStateChanged((u) => {
      setUser(u);
      setIsAdmin(!!u && ADMIN_EMAILS.includes(u.email || ''));
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    const unsubAnn = onSnapshot(query(collection(db, 'hebahan'), orderBy('date', 'desc')), snap => {
      setAnnouncements(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    const unsubAct = onSnapshot(query(collection(db, 'aktiviti'), orderBy('date', 'desc')), snap => {
      setActivities(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => { unsubAnn(); unsubAct(); };
  }, []);

  const login = () => signInWithPopup(auth, provider);
  const logout = () => signOut(auth);

  const handleSave = async () => {
    const col = activeTab === 'hebahan' ? 'hebahan' : 'aktiviti';
    if (editingId) {
      await updateDoc(doc(db, col, editingId), form);
    } else {
      await addDoc(collection(db, col), form);
    }
    setShowForm(false);
    setForm({});
    setEditingId(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Confirm delete?')) return;
    await deleteDoc(doc(db, activeTab === 'hebahan' ? 'hebahan' : 'aktiviti', id));
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setForm(item);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingId(null);
    setForm(activeTab === 'hebahan' 
      ? { title: '', content: '', category: 'UMUM', date: '' }
      : { title: '', date: '', time: '', location: '', description: '' }
    );
    setShowForm(true);
  };

  if (!user) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center space-y-6 max-w-sm w-full mx-4">
        <div className="bg-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
          <span className="text-white text-2xl font-black">A</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900">Admin Panel</h1>
        <p className="text-slate-500 text-sm">ePelajar KK Kulim</p>
        <button onClick={login} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black flex items-center justify-center gap-3">
          <img src="https://www.google.com/favicon.ico" className="w-5 h-5" />
          Log Masuk dengan Google
        </button>
      </div>
    </div>
  );

  if (!isAdmin) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center space-y-4 max-w-sm w-full mx-4">
        <p className="text-2xl">🚫</p>
        <h1 className="text-xl font-black text-slate-900">Akses Ditolak</h1>
        <p className="text-slate-500 text-sm">{user.email} tidak dibenarkan.</p>
        <button onClick={logout} className="w-full py-3 bg-slate-100 text-slate-700 rounded-2xl font-bold">Log Keluar</button>
      </div>
    </div>
  );

  const items = activeTab === 'hebahan' ? announcements : activities;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-black text-slate-900">Admin Panel</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500">{user.email}</span>
          <button onClick={logout} className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex gap-3">
          {(['hebahan', 'aktiviti'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl font-black uppercase text-sm transition-all ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
              {tab}
            </button>
          ))}
        </div>

        <button onClick={handleAdd} className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black">
          <Plus size={18} /> Tambah {activeTab === 'hebahan' ? 'Hebahan' : 'Aktiviti'}
        </button>

        <div className="space-y-3">
          {items.map((item: any) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.date} {item.category ? `· ${item.category}` : ''}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(item)} className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-xl"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-black">{editingId ? 'Edit' : 'Tambah'} {activeTab === 'hebahan' ? 'Hebahan' : 'Aktiviti'}</h2>
              <button onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>

            {activeTab === 'hebahan' ? (
              <>
                <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="Tajuk" value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} />
                <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm" value={form.category || 'UMUM'} onChange={e => setForm({...form, category: e.target.value})}>
                  <option>UMUM</option>
                  <option>AKADEMIK</option>
                  <option>HEP</option>
                </select>
                <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="Tarikh (2026-03-16)" value={form.date || ''} onChange={e => setForm({...form, date: e.target.value})} />
                <textarea className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm h-32" placeholder="Kandungan" value={form.content || ''} onChange={e => setForm({...form, content: e.target.value})} />
              </>
            ) : (
              <>
                <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="Tajuk Program" value={form.title || ''} onChange={e => setForm({...form, title: e.target.value})} />
                <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="Tarikh (2026-03-16)" value={form.date || ''} onChange={e => setForm({...form, date: e.target.value})} />
                <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="Masa (8:00 AM - 10:00 AM)" value={form.time || ''} onChange={e => setForm({...form, time: e.target.value})} />
                <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm" placeholder="Lokasi" value={form.location || ''} onChange={e => setForm({...form, location: e.target.value})} />
                <textarea className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm h-32" placeholder="Penerangan" value={form.description || ''} onChange={e => setForm({...form, description: e.target.value})} />
              </>
            )}

            <button onClick={handleSave} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black flex items-center justify-center gap-2">
              <Check size={18} /> Simpan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
