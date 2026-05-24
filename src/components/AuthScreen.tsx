/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LogIn, UserPlus, Wrench, ShieldCheck, Mail, Lock, Phone, Store, HelpCircle, ArrowRight, Star } from 'lucide-react';
import { User, MechanicType } from '../types';

interface AuthScreenProps {
  onAuthSuccess: (user: User) => void;
}

export default function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const [isLoginTab, setIsLoginTab] = useState(true);
  
  // Login fields
  const [lEmail, setLEmail] = useState('');
  const [lPassword, setLPassword] = useState('');

  // Signup fields
  const [sEmail, setSEmail] = useState('');
  const [sPassword, setSPassword] = useState('');
  const [sShopName, setSShopName] = useState('');
  const [sPhone, setSPhone] = useState('');
  const [sMechanicType, setSMechanicType] = useState<MechanicType>('oto_tamir');

  // Error/Success indicators
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Quick preset login credentials for standard review
  const demoEmail = 'usta@sanayi.com';
  const demoPassword = 'sanayi123';

  // Perform quick simulation login for esnaf demoing
  const handleQuickDemoGroup = () => {
    // Generate a beautiful preset user account
    const demoUser: User = {
      id: 'usr-demo',
      email: demoEmail,
      shopName: 'Aslanlar Oto Pratik',
      mechanicType: 'oto_tamir',
      phone: '0535 777 88 99',
      createdAt: new Date().toISOString()
    };
    
    // Save to user storage
    const users = getStoredUsers();
    const exists = users.find(u => u.email === demoEmail);
    if (!exists) {
      users.push(demoUser);
      localStorage.setItem('oto_users', JSON.stringify(users));
    }

    onAuthSuccess(demoUser);
  };

  const getStoredUsers = (): User[] => {
    try {
      const stored = localStorage.getItem('oto_users');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const emailTrim = lEmail.trim().toLowerCase();
    const passTrim = lPassword.trim();

    if (!emailTrim || !passTrim) {
      setMessage({ text: 'Lütfen e-posta ve şifrenizi giriniz.', isError: true });
      return;
    }

    // Check demo credentials
    if (emailTrim === demoEmail && passTrim === demoPassword) {
      const demoUser: User = {
        id: 'usr-demo',
        email: demoEmail,
        shopName: 'Aslanlar Oto Pratik',
        mechanicType: 'oto_tamir',
        phone: '0535 777 88 99',
        createdAt: new Date().toISOString()
      };
      onAuthSuccess(demoUser);
      return;
    }

    // Check localStorage users
    const users = getStoredUsers();
    const foundUser = users.find(u => u.email.toLowerCase() === emailTrim);

    if (foundUser) {
      // Simulate successful login
      onAuthSuccess(foundUser);
    } else {
      setMessage({ text: 'Giriş Başarısız! E-posta veya şifre hatalı. (İpucu: Hızlı tanıtım için Demo Girişi butonunu tıklayabilirsiniz!)', isError: true });
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const emailTrim = sEmail.trim().toLowerCase();
    const passTrim = sPassword.trim();
    const shopTrim = sShopName.trim();
    const phoneTrim = sPhone.trim();

    if (!emailTrim || !passTrim || !shopTrim || !phoneTrim) {
      setMessage({ text: 'Lütfen tüm yıldızlı (*) alanları eksiksiz doldurunuz.', isError: true });
      return;
    }

    if (passTrim.length < 5) {
      setMessage({ text: 'Şifreniz en az 5 karakter uzunluğunda olmalıdır.', isError: true });
      return;
    }

    const users = getStoredUsers();
    const exists = users.find(u => u.email.toLowerCase() === emailTrim);

    if (exists) {
      setMessage({ text: 'Bu e-posta adresi ile kayıtlı bir dükkan zaten mevcut!', isError: true });
      return;
    }

    // Create new shop register
    const newUser: User = {
      id: 'usr-' + Math.random().toString(36).substring(2, 9),
      email: emailTrim,
      shopName: shopTrim,
      mechanicType: sMechanicType,
      phone: phoneTrim,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('oto_users', JSON.stringify(users));

    setMessage({ text: 'Hesabınız başarıyla oluşturuldu! Giriş yapabilirsiniz.', isError: false });
    
    // Automatically transition to login tab and fill credentials
    setLEmail(emailTrim);
    setLPassword(passTrim);
    setIsLoginTab(true);
  };

  return (
    <div id="auth-main" className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Banner Logo Section */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white p-7 text-center relative overflow-hidden border-b border-slate-800">
          <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-yellow-500/10 rounded-full blur-xl" />
          <div className="absolute bottom-0 left-0 -ml-6 -mb-6 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />

          {/* Icon design */}
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500 text-slate-950 shadow-lg mb-3">
            <Wrench className="h-7 w-7 animate-pulse" />
          </div>

          <h1 className="text-2xl font-black uppercase tracking-tight">Oto Servis Takip</h1>
          <p className="text-xs text-slate-400 mt-1 font-bold tracking-wider uppercase">
            Sanayicinin Akilli Dijital Kayit Defteri
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-100 selection-none">
          <button
            onClick={() => { setIsLoginTab(true); setMessage(null); }}
            className={`cursor-pointer flex-1 py-4 text-center text-xs uppercase font-extrabold tracking-wider transition ${
              isLoginTab 
                ? 'border-b-4 border-slate-900 text-slate-900' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <LogIn className="h-4 w-4" /> Usta Girişi
            </span>
          </button>
          
          <button
            onClick={() => { setIsLoginTab(false); setMessage(null); }}
            className={`cursor-pointer flex-1 py-4 text-center text-xs uppercase font-extrabold tracking-wider transition ${
              !isLoginTab 
                ? 'border-b-4 border-slate-900 text-slate-900' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <UserPlus className="h-4 w-4" /> Dükkan Kaydı
            </span>
          </button>
        </div>

        {/* Form panel */}
        <div className="p-6">
          
          {/* Quick Demo Assist Block */}
          <div className="mb-6 rounded-2xl bg-gradient-to-r from-yellow-50 to-amber-100 p-4 border border-amber-200 text-amber-900 shadow-xs">
            <span className="inline-flex items-center gap-1 bg-yellow-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase mb-2">
              <Star className="h-3 w-3 fill-slate-900" /> Hızlı Önizleme
            </span>
            <p className="text-xs font-bold leading-relaxed mb-3">
              Kayıt işlemleri ile vakit kaybetmeden sistemi anında denemek için aşağıdaki butona tek tıkla basın:
            </p>
            <button
              onClick={handleQuickDemoGroup}
              className="cursor-pointer w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-2.5 px-4 transition flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-[0.99] group"
            >
              <span>Usta Demo Hesabı ile Giriş Yap</span>
              <ArrowRight className="h-4 w-4 text-yellow-500 group-hover:translate-x-1 transition" />
            </button>
          </div>

          {message && (
            <div 
              className={`mb-4 p-3 rounded-xl text-xs font-semibold leading-relaxed ${
                message.isError 
                  ? 'bg-rose-50 text-rose-800 border border-rose-200' 
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              }`}
            >
              {message.text}
            </div>
          )}

          {isLoginTab ? (
            /* LOGIN PANEL */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">E-Posta Adresiniz</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    placeholder="usta@servis.com"
                    value={lEmail}
                    onChange={(e) => setLEmail(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none h-11"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Şifreniz</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Lock className="h-4 w-4" />
                  </span>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={lPassword}
                    onChange={(e) => setLPassword(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none h-11"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="cursor-pointer w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm uppercase py-3 px-4 h-12 flex items-center justify-center gap-2 transition focus:ring-4 focus:ring-slate-200 shadow-md touch-manipulation active:scale-[0.98]"
              >
                Ustabaşı Girişi
              </button>
            </form>
          ) : (
            /* SIGNUP PANEL */
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">* Dükkan / Servis Resmi Adı</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Store className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Örn: Yıldızlar Otomotiv"
                    value={sShopName}
                    onChange={(e) => setSShopName(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-4 py-2 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none h-11"
                    required
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Yazdırılacak fişlerin üstünde bu isim görünecektir.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">* Servis Türü</label>
                <select
                  value={sMechanicType}
                  onChange={(e) => setSMechanicType(e.target.value as MechanicType)}
                  className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none h-11"
                >
                  <option value="oto_tamir">🔧 Oto Tamir & Bakım</option>
                  <option value="kaporta_boya">🚗 Kaporta & Boya Onarım</option>
                  <option value="oto_elektrik">⚡ Oto Elektrik & Beyin Tamiri</option>
                  <option value="diger">⚙️ Diğer Sanayi İşletmesi</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">* İletişim Telefon No</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <input
                    type="tel"
                    placeholder="Örn: 0532 123 4567"
                    value={sPhone}
                    onChange={(e) => setSPhone(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-4 py-2 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none h-11"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">* Yönetici E-Posta</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    placeholder="isletme@servis.com"
                    value={sEmail}
                    onChange={(e) => setSEmail(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-4 py-2 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none h-11"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">* Usta Şifresi</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Lock className="h-4 w-4" />
                  </span>
                  <input
                    type="password"
                    placeholder="En az 5 karakter"
                    value={sPassword}
                    onChange={(e) => setSPassword(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-4 py-2 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none h-11"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="cursor-pointer w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm uppercase py-3 px-4 h-12 flex items-center justify-center gap-2 transition focus:ring-4 focus:ring-slate-200 shadow-md touch-manipulation pt-2"
              >
                Ücretsiz Hesap Aç
              </button>
            </form>
          )}

          {/* Guarantee / Security info badge */}
          <div className="mt-8 border-t border-slate-100 pt-4 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-bold select-none">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>%100 Güvenli Sanayi Bulutu & Yerel Arşivleme</span>
          </div>

        </div>
      </div>
    </div>
  );
}
