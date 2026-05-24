/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit3, X, Check, FileText, Phone, User, DollarSign } from 'lucide-react';
import { VehicleRecord, ServiceStatus } from '../types';
import { POPULAR_BRANDS, BRAND_MODELS, COMMON_OPERATIONS } from '../data';

interface VehicleFormProps {
  onSave: (record: Omit<VehicleRecord, 'id' | 'ustaId' | 'girisTarihi' | 'guncellemeTarihi'> & { id?: string }) => void;
  editRecord?: VehicleRecord | null;
  onCancelEdit?: () => void;
}

export default function VehicleForm({ onSave, editRecord, onCancelEdit }: VehicleFormProps) {
  const [plaka, setPlaka] = useState('');
  const [marka, setMarka] = useState('');
  const [customMarka, setCustomMarka] = useState('');
  const [model, setModel] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [islem, setIslem] = useState('');
  const [customIslem, setCustomIslem] = useState('');
  
  // Split custom fields for better master interface
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tutar, setTutar] = useState('');
  const [durum, setDurum] = useState<ServiceStatus>('Beklemede');
  const [notlar, setNotlar] = useState('');

  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [isCustomMarka, setIsCustomMarka] = useState(false);
  const [isCustomModel, setIsCustomModel] = useState(false);
  const [isCustomIslem, setIsCustomIslem] = useState(false);

  // Parse name & phone from consolidated "telefon" field during edit trigger
  useEffect(() => {
    if (editRecord) {
      setPlaka(editRecord.plaka);
      
      const brandRegistered = POPULAR_BRANDS.includes(editRecord.marka);
      if (brandRegistered) {
        setMarka(editRecord.marka);
        setIsCustomMarka(false);
      } else {
        setMarka('diger');
        setCustomMarka(editRecord.marka);
        setIsCustomMarka(true);
      }

      const modelsForBrand = BRAND_MODELS[editRecord.marka] || [];
      const modelRegistered = modelsForBrand.includes(editRecord.model);
      if (modelRegistered) {
        setModel(editRecord.model);
        setIsCustomModel(false);
      } else {
        setModel('diger');
        setCustomModel(editRecord.model);
        setIsCustomModel(true);
      }

      const operationRegistered = COMMON_OPERATIONS.includes(editRecord.islem);
      if (operationRegistered) {
        setIslem(editRecord.islem);
        setIsCustomIslem(false);
      } else {
        setIslem('diger');
        setCustomIslem(editRecord.islem);
        setIsCustomIslem(true);
      }

      // Try split "telefon" field which may look like "Ahmet Yılmaz (0555 123 4567)"
      const tVal = editRecord.telefon || '';
      const match = tVal.match(/^(.*?)\s*\((.*?)\)$/);
      if (match) {
        setCustomerName(match[1]);
        setCustomerPhone(match[2]);
      } else {
        // Fallback
        if (tVal.replace(/[^0-9]/g, '').length > 6) {
          setCustomerPhone(tVal);
          setCustomerName('');
        } else {
          setCustomerName(tVal);
          setCustomerPhone('');
        }
      }

      setTutar(editRecord.tutar ? editRecord.tutar.toString() : '');
      setDurum(editRecord.durum);
      setNotlar(editRecord.notlar || '');
    } else {
      resetForm();
    }
  }, [editRecord]);

  // Sync brand change suggestions triggers
  useEffect(() => {
    if (marka && marka !== 'diger') {
      const models = BRAND_MODELS[marka] || [];
      setAvailableModels(models);
      if (models.length > 0 && !editRecord) {
        setModel(models[0]);
        setIsCustomModel(false);
      }
    } else {
      setAvailableModels([]);
      if (!editRecord) {
        setModel('diger');
        setIsCustomModel(true);
      }
    }
  }, [marka]);

  const resetForm = () => {
    setPlaka('');
    setMarka(POPULAR_BRANDS[0]);
    setIsCustomMarka(false);
    setCustomMarka('');
    setModel('');
    setIsCustomModel(false);
    setCustomModel('');
    setIslem(COMMON_OPERATIONS[0]);
    setIsCustomIslem(false);
    setCustomIslem('');
    setCustomerName('');
    setCustomerPhone('');
    setTutar('');
    setDurum('Beklemede');
    setNotlar('');
  };

  const handlePlateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.toUpperCase();
    raw = raw.replace(/[^A-Z0-9\s]/g, '');
    setPlaka(raw);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plaka.trim()) {
      alert('Araç plakasını giriniz!');
      return;
    }

    const finalBrand = marka === 'diger' ? customMarka.trim() : marka;
    const finalModel = model === 'diger' ? customModel.trim() : model;
    const finalOperation = islem === 'diger' ? customIslem.trim() : islem;

    if (!finalBrand) {
      alert('Araç markasını giriniz!');
      return;
    }
    if (!finalModel) {
      alert('Araç modelini giriniz!');
      return;
    }
    if (!finalOperation) {
      alert('Yapılan işlemi belirtiniz!');
      return;
    }

    // Combine Customer Name and Phone to consolidated single telephone column
    let combinedPhone = '';
    const nameTrim = customerName.trim();
    const phoneTrim = customerPhone.trim();
    if (nameTrim && phoneTrim) {
      combinedPhone = `${nameTrim} (${phoneTrim})`;
    } else if (nameTrim) {
      combinedPhone = nameTrim;
    } else if (phoneTrim) {
      combinedPhone = phoneTrim;
    } else {
      combinedPhone = 'Cari Müşteri';
    }

    onSave({
      id: editRecord?.id,
      plaka: plaka.trim(),
      marka: finalBrand,
      model: finalModel,
      islem: finalOperation,
      telefon: combinedPhone,
      tutar: Number(tutar) || 0,
      durum,
      notlar: notlar.trim()
    });

    if (!editRecord) {
      resetForm();
    }
  };

  return (
    <div id="vehicle-form" className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {editRecord ? (
            <Edit3 className="h-5 w-5 text-yellow-500" />
          ) : (
            <PlusCircle className="h-5 w-5 text-yellow-500 animate-pulse" />
          )}
          <h2 className="font-extrabold text-sm tracking-wide uppercase">
            {editRecord ? 'Araç Kaydını Güncelle' : 'YENİ MÜŞTERİ & ARAÇ GİRİŞİ'}
          </h2>
        </div>
        
        {editRecord && onCancelEdit && (
          <button
            onClick={onCancelEdit}
            className="cursor-pointer text-slate-300 hover:text-white bg-slate-800 rounded-lg px-2.5 py-1 transition text-xs flex items-center gap-1 font-bold"
          >
            <X className="h-4 w-4" /> Vazgeç
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        
        {/* Plaka & Durum */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Araç Plakası <span className="text-red-500">*</span>
            </label>
            <div className="flex h-12 border-2 border-slate-300 focus-within:border-slate-800 rounded-xl overflow-hidden shadow-xs bg-slate-50">
              <div className="bg-blue-600 text-white flex flex-col items-center justify-center px-2 text-[9px] font-mono leading-none select-none">
                <span className="font-extrabold text-[11px] mb-0.5">TR</span>
                <span className="text-[6px] tracking-tight">Oto Servis</span>
              </div>
              <input
                type="text"
                placeholder="ÖRN: 34 USTA 53"
                value={plaka}
                onChange={handlePlateChange}
                required
                className="w-full px-3 text-slate-900 font-mono text-lg font-black tracking-wider uppercase focus:outline-none bg-white placeholder-slate-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Servis Durumu
            </label>
            <select
              value={durum}
              onChange={(e) => setDurum(e.target.value as ServiceStatus)}
              className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 px-3 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none h-12"
            >
              <option value="Beklemede">⏱️ Beklemede (Sırada)</option>
              <option value="İşlemde">🔧 İşlemde (Liftte Tamirde)</option>
              <option value="Hazır">💯 Hazır (Yol Testi Bitti)</option>
              <option value="Teslim Edildi">✅ Teslim Edildi (Arşive Kaldır)</option>
            </select>
          </div>
        </div>

        {/* Marka & Model */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Araç Markası <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                value={marka}
                onChange={(e) => {
                  const val = e.target.value;
                  setMarka(val);
                  if (val === 'diger') {
                    setIsCustomMarka(true);
                  } else {
                    setIsCustomMarka(false);
                    setCustomMarka('');
                  }
                }}
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none h-12"
              >
                {POPULAR_BRANDS.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
                <option value="diger">⚙️ Diğer Marka...</option>
              </select>

              {isCustomMarka && (
                <input
                  type="text"
                  placeholder="Marka Girin"
                  value={customMarka}
                  onChange={(e) => setCustomMarka(e.target.value)}
                  className="w-1/2 rounded-xl border-2 border-amber-300 bg-white px-3 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none"
                  required
                />
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Araç Modeli <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                value={model}
                disabled={marka === 'diger'}
                onChange={(e) => {
                  const val = e.target.value;
                  setModel(val);
                  if (val === 'diger') {
                    setIsCustomModel(true);
                  } else {
                    setIsCustomModel(false);
                    setCustomModel('');
                  }
                }}
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none disabled:bg-slate-100 h-12"
              >
                {availableModels.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
                <option value="diger">⚙️ Diğer Model...</option>
              </select>

              {(isCustomModel || marka === 'diger') && (
                <input
                  type="text"
                  placeholder="Model Girin"
                  value={customModel}
                  onChange={(e) => setCustomModel(e.target.value)}
                  className="w-1/2 rounded-xl border-2 border-amber-300 bg-white px-3 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none"
                  required
                />
              )}
            </div>
          </div>
        </div>

        {/* Yapılan İşlem */}
        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
            Yapılan İşlem / Tamirat Detayı <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            <select
              value={islem}
              onChange={(e) => {
                const val = e.target.value;
                setIslem(val);
                if (val === 'diger') {
                  setIsCustomIslem(true);
                } else {
                  setIsCustomIslem(false);
                  setCustomIslem('');
                }
              }}
              className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none h-12"
            >
              {COMMON_OPERATIONS.map(op => (
                <option key={op} value={op}>{op}</option>
              ))}
              <option value="diger">✍️ Diğer Özel Bir İşlem Yaz...</option>
            </select>

            {(isCustomIslem || islem === 'diger') && (
              <textarea
                placeholder="Örn: Triger kayışı değişti, antifriz yenilendi, diskler tornalandı..."
                rows={2}
                value={customIslem}
                onChange={(e) => setCustomIslem(e.target.value)}
                className="w-full rounded-xl border-2 border-amber-300 bg-white p-3 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none"
                required
              />
            )}
          </div>
        </div>

        {/* Müşteri Kimliği, Telefon, Ücret */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Müşteri Adı Soyadı
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Örn: Süleyman Çelik"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-3 py-2 text-sm font-bold text-slate-800 focus:border-slate-800 focus:outline-none h-12"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Müşteri Cep Telefonu
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Phone className="h-4 w-4" />
              </span>
              <input
                type="tel"
                placeholder="Örn: 0532 111 22 33"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-3 py-2 text-sm font-mono font-bold text-slate-800 focus:border-slate-800 focus:outline-none h-12"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              İşçilik / Tutar (TL)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <DollarSign className="h-4 w-4" />
              </span>
              <input
                type="number"
                placeholder="Örn: 4800"
                value={tutar}
                onChange={(e) => setTutar(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-3 py-2 text-sm font-mono font-bold text-slate-800 focus:border-slate-800 focus:outline-none h-12"
              />
            </div>
          </div>
        </div>

        {/* Notlar */}
        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
            İş Emri / Usta Notları (Müşterinin Görmediği Notlar)
          </label>
          <div className="relative">
            <span className="absolute top-3 left-3.5 text-slate-400">
              <FileText className="h-4 w-4" />
            </span>
            <textarea
              placeholder="Örn: Ön karter contasında hafif yağ sızdırması var. Bir sonraki gelişte değişecek."
              rows={2}
              value={notlar}
              onChange={(e) => setNotlar(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-200 bg-white pl-10 pr-3 py-3 text-sm font-semibold text-slate-800 focus:border-slate-800 focus:outline-none"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            className="cursor-pointer flex-1 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm uppercase py-3.5 rounded-xl h-12 flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-[0.99]"
          >
            {editRecord ? 'Değişiklikleri Arşive Kaydet' : 'Kabul Girişini Tamamla (Ekle)'}
          </button>
          
          {editRecord && (
            <button
              type="button"
              onClick={() => { resetForm(); if (onCancelEdit) onCancelEdit(); }}
              className="cursor-pointer rounded-xl border-2 border-slate-200 hover:bg-slate-50 text-slate-700 py-3.5 px-4 text-xs font-bold"
            >
              İptal Et
            </button>
          )}
        </div>

      </form>
    </div>
  );
}
