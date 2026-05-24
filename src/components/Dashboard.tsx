/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LogOut, Wrench, Shield, CircleAlert, Sparkles, Download, Upload, Info } from 'lucide-react';
import { UstaUser, VehicleRecord, ServiceStatus } from '../types';
import VehicleStats from './VehicleStats';
import VehicleForm from './VehicleForm';
import VehicleList from './VehicleList';
import AdSpace from './AdSpace';
import ReceiptModal from './ReceiptModal';
import { StorageDB } from '../data';

interface DashboardProps {
  user: UstaUser;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [vehicles, setVehicles] = useState<VehicleRecord[]>([]);
  const [editRecord, setEditRecord] = useState<VehicleRecord | null>(null);
  const [selectedVehicleForReceipt, setSelectedVehicleForReceipt] = useState<VehicleRecord | null>(null);
  const [systemMessage, setSystemMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Load vehicles on land or when user changes
  useEffect(() => {
    loadVehicles();
  }, [user.id]);

  const loadVehicles = () => {
    const list = StorageDB.getVehicles(user.id);
    setVehicles(list);
  };

  const clearMessageSoon = () => {
    setTimeout(() => setSystemMessage(null), 5000);
  };

  // Create or Update vehicle
  const handleSaveVehicle = (record: Omit<VehicleRecord, 'id' | 'ustaId' | 'girisTarihi' | 'guncellemeTarihi'> & { id?: string }) => {
    if (record.id) {
      // Find existing
      const existing = vehicles.find(v => v.id === record.id);
      if (existing) {
        const updated: VehicleRecord = {
          ...existing,
          plaka: record.plaka,
          marka: record.marka,
          model: record.model,
          islem: record.islem,
          telefon: record.telefon,
          tutar: record.tutar,
          durum: record.durum,
          notlar: record.notlar,
          guncellemeTarihi: new Date().toISOString()
        };
        StorageDB.updateVehicle(user.id, updated);
        setSystemMessage({ text: `${record.plaka} araç onarım bilgisi başarıyla güncellendi.`, isError: false });
      }
    } else {
      // Create new
      StorageDB.addVehicle(user.id, record);
      setSystemMessage({ text: `${record.plaka} araç servis kabul kaydı başarıyla açıldı.`, isError: false });
    }
    setEditRecord(null);
    loadVehicles();
    clearMessageSoon();
  };

  // Delete vehicle
  const handleDeleteVehicle = (id: string) => {
    StorageDB.deleteVehicle(user.id, id);
    setSystemMessage({ text: 'Araç kaydı arşivden tamamen silindi.', isError: false });
    if (editRecord?.id === id) {
      setEditRecord(null);
    }
    loadVehicles();
    clearMessageSoon();
  };

  // Fast cycle status change (via list steppers)
  const handleStatusChange = (id: string, nextStatus: ServiceStatus) => {
    const list = [...vehicles];
    const idx = list.findIndex(v => v.id === id);
    if (idx !== -1) {
      list[idx] = {
        ...list[idx],
        durum: nextStatus,
        guncellemeTarihi: new Date().toISOString()
      };
      StorageDB.setVehicles(user.id, list);
      setVehicles(list);
      setSystemMessage({ text: `${list[idx].plaka} durumu "${nextStatus}" olarak güncellendi.`, isError: false });
      clearMessageSoon();
    }
  };

  // Export JSON Backup file natively
  const handleExportBackup = () => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(vehicles, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      const safetyShopName = user.isyeriAdi.replace(/[^a-zA-Z0-9]/g, '_');
      downloadAnchor.setAttribute("download", `Oto_Servis_Yedek_${safetyShopName}_${new Date().toLocaleDateString('tr-TR')}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setSystemMessage({ text: 'Tüm dükkan yedek dosyası (.JSON) cihazınıza indirildi.', isError: false });
      clearMessageSoon();
    } catch {
      setSystemMessage({ text: 'Yedekleme dosyası oluşturulamadı.', isError: true });
      clearMessageSoon();
    }
  };

  // Import JSON Backup file directly
  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed)) {
            // Basic schema validation
            const isValid = parsed.every(item => item.id && item.plaka && item.marka);
            if (isValid) {
              // Ensure imported items match current ustaId if needed or map them
              const mapped = parsed.map(item => ({
                ...item,
                ustaId: user.id
              }));
              StorageDB.setVehicles(user.id, mapped);
              setVehicles(mapped);
              setSystemMessage({ text: `Yedek başarıyla geri yüklendi! Toplam ${mapped.length} araç aktarıldı.`, isError: false });
            } else {
              setSystemMessage({ text: 'HATA: Dosya içeriği oto servis şablonu ile uyumlu değil.', isError: true });
            }
          } else {
            setSystemMessage({ text: 'HATA: Geçersiz dosya formatı.', isError: true });
          }
          clearMessageSoon();
        } catch {
          setSystemMessage({ text: 'Dosya okunurken bir hata oluştu.', isError: true });
          clearMessageSoon();
        }
      };
    }
  };

  return (
    <div className="container mx-auto px-4 py-6" id="dashboard-root">
      
      {/* Three Column AdSense Grid Master Layout */}
      <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
        
        {/* LEFT COLUMN: Skyscraper Ad (Hidden on mobile/tablet) */}
        <div className="hidden lg:block sticky top-6">
          <AdSpace type="sidebar-left" />
        </div>

        {/* MIDDLE COLUMN: Core Platform content */}
        <div className="flex-1 w-full max-w-4xl space-y-6">
          
          {/* Shop Header Banner Card */}
          <div className="bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-500 text-slate-950 font-black shadow-md">
                  <Wrench className="h-6 w-6" />
                </span>
                <div>
                  <h1 className="text-lg sm:text-xl font-black uppercase tracking-tight leading-none">
                    {user.isyeriAdi}
                  </h1>
                  <p className="text-xs text-slate-400 mt-1.5 font-bold flex items-center gap-1">
                    <Shield className="h-3 w-3 text-emerald-400" />
                    <span>Usta: {user.ustaAdi} • Yetkili Panel</span>
                  </p>
                </div>
              </div>

              {/* Top Controls: Sign-out */}
              <div className="flex flex-wrap items-center gap-2">
                
                {/* Backup Actions */}
                <button
                  onClick={handleExportBackup}
                  className="cursor-pointer flex items-center gap-1 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 px-3 py-2 text-xs font-bold text-white transition"
                  title="Yedek Dosyası İndir"
                >
                  <Download className="h-3.5 w-3.5 text-yellow-500" />
                  <span className="hidden sm:inline">JSON Yedek AL</span>
                </button>

                <label className="cursor-pointer flex items-center gap-1 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 px-3 py-2 text-xs font-bold text-white transition">
                  <Upload className="h-3.5 w-3.5 text-blue-400" />
                  <span className="hidden sm:inline">Yedek Yükle</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />
                </label>

                <button
                  onClick={onLogout}
                  className="cursor-pointer flex items-center gap-1.5 bg-red-650 hover:bg-red-700 text-white rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Çıkış Yap</span>
                </button>
              </div>
            </div>

            {/* Quick Informative Info strip */}
            <div className="bg-yellow-50 px-5 py-2 text-xs font-bold text-yellow-800 border-t border-yellow-100 flex items-center gap-1.5 select-none">
              <Sparkles className="h-4 w-4 shrink-0 text-yellow-600 animate-pulse" />
              <span>Oto Servis Takip Boierplate aktif. Araçlarınızı listeleyebilir, durumlarını tek tıkla değiştirebilirsiniz.</span>
            </div>
          </div>

          {/* System status notification drawer */}
          {systemMessage && (
            <div 
              className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2 leading-relaxed animate-in fade-in duration-200 shadow-xs ${
                systemMessage.isError 
                  ? 'bg-rose-50 border border-rose-200 text-rose-800' 
                  : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
              }`}
            >
              <CircleAlert className="h-4 h-4 text-emerald-600 shrink-0" />
              <span>{systemMessage.text}</span>
            </div>
          )}

          {/* Core Input Form Module */}
          <VehicleForm 
            onSave={handleSaveVehicle} 
            editRecord={editRecord} 
            onCancelEdit={() => setEditRecord(null)}
          />

          {/* Horizontal Header Leaderboard Ad Box */}
          <AdSpace type="horizontal-top" />

          {/* Interactive Statistics Widgets */}
          <div className="space-y-2">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">
              GÜNCEL ATÖLYE ÖZETİ
            </h3>
            <VehicleStats vehicles={vehicles} />
          </div>

          {/* Vehicles List Database Table */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between pl-1">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">
                KAPIDAKİ / ARŞİVDEKİ TÜM ARAÇLAR
              </h3>
              <p className="text-[11px] text-slate-400 font-bold">
                Toplam Miktar: <b>{vehicles.length}</b>, Süzüldü: <b>{vehicles.length}</b>
              </p>
            </div>
            
            <VehicleList 
              vehicles={vehicles}
              onEdit={(record) => {
                setEditRecord(record);
                // Scroll smoothly to form
                document.getElementById('vehicle-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onDelete={handleDeleteVehicle}
              onStatusChange={handleStatusChange}
              onPrintSelect={(record) => setSelectedVehicleForReceipt(record)}
            />
          </div>

          {/* Square Adense Feed Ad Box */}
          <AdSpace type="horizontal-bottom" />

          {/* Instructional Help card */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 text-xs text-indigo-900 leading-relaxed space-y-2">
            <h4 className="font-extrabold flex items-center gap-1.5">
              <Info className="h-4.5 w-4.5 text-indigo-600 shrink-0" />
              <span>Usta Bilgilendirmesi & Vercel Dağıtım Açıklaması</span>
            </h4>
            <p>
              Girdiğiniz veriler şu an tarayıcınızın **yerel yedek alanına (LocalStorage)** kaydedilir. Dükkanı kapatıp yarın tekrar girdiğinizde veya sistemi Vercel üzerinde canlıya aldığınızda bile araçlarınız burada görünmeye devam eder. Dilerseniz üst köşedeki **JSON Yedek Al** butonu ile tüm veritabanınızı tek bir dosya olarak telefonunuza yedekleyebilir, telefon değiştirdiğinizde **Yedek Yükle** diyerek geri yükleyebilirsiniz.
            </p>
          </div>

        </div>

        {/* RIGHT COLUMN: Skyscraper Ad (Hidden on mobile/tablet) */}
        <div className="hidden lg:block sticky top-6">
          <AdSpace type="sidebar-right" />
        </div>

      </div>

      {/* Invoice Ticket overlay pop-up modal */}
      {selectedVehicleForReceipt && (
        <ReceiptModal 
          vehicle={selectedVehicleForReceipt}
          user={user}
          onClose={() => setSelectedVehicleForReceipt(null)}
        />
      )}

    </div>
  );
}
