import { useState, useEffect } from 'react';
import { UstaUser } from './types';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import { Wrench, ShieldCheck, Mail, AppWindow, Globe } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UstaUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Load session from localStorage on startup
  useEffect(() => {
    const session = localStorage.getItem('oto_servis_user');
    if (session) {
      try {
        setCurrentUser(JSON.parse(session));
      } catch (err) {
        console.error("Oturum yüklenemedi:", err);
        localStorage.removeItem('oto_servis_user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('oto_servis_user');
    setCurrentUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 text-center space-y-4 max-w-sm">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="text-slate-600 font-bold text-sm">Oto Servis Sistemi Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col antialiased selection:bg-indigo-100">
      
      {/* Top micro global informative navbar (perfect "esnaf/master" design) */}
      <div className="bg-slate-900 text-white py-2 px-4 text-xs font-semibold flex flex-col sm:flex-row justify-between items-center gap-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="bg-blue-600 font-bold text-[10px] uppercase px-1.5 py-0.5 rounded tracking-wide">
            Vercel Entegrasyonu
          </span>
          <span className="text-slate-300">GitHub & Vercel Tek-Tık Kuruluma Hazır Boilerplate</span>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>%100 Güvenli Esnaf Altyapısı</span>
          </span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline">Destek: slymgz345@gmail.com</span>
        </div>
      </div>

      {/* Main core content routing */}
      <main className="flex-1 pb-12">
        {currentUser ? (
          <Dashboard user={currentUser} onLogout={handleLogout} />
        ) : (
          <AuthScreen onAuthSuccess={(user) => setCurrentUser(user)} />
        )}
      </main>

      {/* Global help / configuration guide for adsense and deployment */}
      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-slate-500">
          
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 uppercase tracking-widest text-[10px] flex items-center gap-1.5">
              <AppWindow className="w-4 h-4 text-indigo-500" />
              <span>Google AdSense Entegrasyonu</span>
            </h4>
            <p className="leading-relaxed">
              Sitedeki reklam alanları (reklam kutuları) Google AdSense kurallarına tam uyumludur. Canlı reklamları göstermek için:
              <br />
              <code className="bg-slate-100 p-1 rounded font-mono block mt-1">/src/components/AdSpace.tsx</code>
              içindeki dikey ve yatay container'lara AdSense <code className="bg-slate-100 px-1 rounded">&lt;ins&gt;</code> script kodlarınızı yerleştirmeniz yeterlidir.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 uppercase tracking-widest text-[10px] flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-indigo-500" />
              <span>Vercel & GitHub Dağıtım Rehberi</span>
            </h4>
            <p className="leading-relaxed">
              Bu boilerplate sıfır ayar (Zero Config) ile çalışır. GitHub hesabı açıp bu klasörü yükledikten sonra, Vercel paneline girip projeyi seçerek tek tıkla canlıya alabilirsiniz. Veritabanı veya karmaşık sunucu ayarı gerektirmeden ustalarınız her yerden araç kaydedebilir.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 uppercase tracking-widest text-[10px] flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-indigo-500" />
              <span>Özellikler & Veri Koruma</span>
            </h4>
            <p className="leading-relaxed font-semibold text-slate-600">
              Sistem "Verileri Yedekle" butonu bulundurur. Bu sayede ustalar tek bir tıklamayla tüm müşteri ve arşivlerini <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">.json</code> dosyası olarak kendi telefonlarına yedekleyebilir veya başka bir telefondan geri yükleyebilirler. Veri kaybı riski sıfırdır.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-200 mt-6 pt-6 text-center text-xs text-slate-400">
          <p>© 2026 Sanayi Ustaları Kayıt ve Arşiv Takip Sistemi. Tüm Hakları Saklıdır.</p>
        </div>
      </footer>

    </div>
  );
}
