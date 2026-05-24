/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Printer, Edit2, Trash2, Calendar, ClipboardCheck, SlidersHorizontal, PhoneCall } from 'lucide-react';
import { VehicleRecord, ServiceStatus } from '../types';

interface VehicleListProps {
  vehicles: VehicleRecord[];
  onEdit: (record: VehicleRecord) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, nextStatus: ServiceStatus) => void;
  onPrintSelect: (record: VehicleRecord) => void;
}

export default function VehicleList({ vehicles, onEdit, onDelete, onStatusChange, onPrintSelect }: VehicleListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');

  const uniqueBrands = Array.from(new Set(vehicles.map(v => v.marka))).filter(Boolean);

  // Filter vehicles
  const filteredVehicles = vehicles.filter(v => {
    const searchLow = searchTerm.toLowerCase();
    const matchesSearch = 
      v.plaka.toLowerCase().includes(searchLow) ||
      v.marka.toLowerCase().includes(searchLow) ||
      v.model.toLowerCase().includes(searchLow) ||
      v.islem.toLowerCase().includes(searchLow) ||
      v.telefon.toLowerCase().includes(searchLow);
    
    const matchesStatus = statusFilter === 'all' || v.durum === statusFilter;
    const matchesBrand = brandFilter === 'all' || v.marka === brandFilter;

    return matchesSearch && matchesStatus && matchesBrand;
  });

  const getStatusBadge = (status: ServiceStatus) => {
    switch (status) {
      case 'Beklemede':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 border border-amber-200">
            ⏱️ Beklemede (Sırada)
          </span>
         );
      case 'İşlemde':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-800 border border-orange-200">
            🔧 Liftte / İşlemde
          </span>
        );
      case 'Hazır':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800 border border-blue-200">
            🏎️ Yol Testi / Hazır
          </span>
        );
      case 'Teslim Edildi':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
            ✅ Teslim Edildi
          </span>
        );
    }
  };

  const formatPrice = (price?: number) => {
    if (price === undefined) return '0 TL';
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(price);
  };

  const formatDate = (isoStr: string) => {
    try {
      return new Date(isoStr).toLocaleDateString('tr-TR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="space-y-4">
      
      {/* Search and Filters Header */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-3">
        
        {/* Search Input */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
            <Search className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            placeholder="Plaka, Müşteri Bilgisi, Marka veya Yapılan İşlem ile filtrele..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-200 focus:border-slate-800 focus:bg-white rounded-xl pl-11 pr-4 py-3 text-sm font-semibold text-slate-950 focus:outline-none placeholder-slate-400 transition"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setStatusFilter('all')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-black transition ${
                statusFilter === 'all'
                  ? 'bg-slate-950 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Hepsi ({vehicles.length})
            </button>
            <button
              onClick={() => setStatusFilter('Beklemede')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-black transition ${
                statusFilter === 'Beklemede'
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-100 text-amber-700 hover:bg-amber-200'
              }`}
            >
              ⏱️ Sırada ({vehicles.filter(v => v.durum === 'Beklemede').length})
            </button>
            <button
              onClick={() => setStatusFilter('İşlemde')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-black transition ${
                statusFilter === 'İşlemde'
                  ? 'bg-orange-600 text-white'
                  : 'bg-slate-100 text-orange-700 hover:bg-orange-200'
              }`}
            >
              🔧 Liftte ({vehicles.filter(v => v.durum === 'İşlemde').length})
            </button>
            <button
              onClick={() => setStatusFilter('Hazır')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-black transition ${
                statusFilter === 'Hazır'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              🏎️ Yol Testi ({vehicles.filter(v => v.durum === 'Hazır').length})
            </button>
            <button
              onClick={() => setStatusFilter('Teslim Edildi')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-black transition ${
                statusFilter === 'Teslim Edildi'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-emerald-700 hover:bg-emerald-200'
              }`}
            >
              ✅ Teslimler ({vehicles.filter(v => v.durum === 'Teslim Edildi').length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-black text-slate-700 focus:outline-none focus:border-slate-800"
            >
              <option value="all">Filtre: Tüm Markalar</option>
              {uniqueBrands.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>

      </div>

      {filteredVehicles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
          <ClipboardCheck className="h-10 w-10 text-slate-300 mx-auto mb-2" />
          <p className="font-bold text-slate-700 text-sm">Giriş kaydı bulunamadı.</p>
          <p className="text-xs text-slate-400 mt-1">Farklı bir plaka aramayı deneyebilir veya üst formdan yeni araç kabulü yapabilirsiniz.</p>
        </div>
      ) : (
        <>
          {/* TABLE VIEW (MD+) */}
          <div className="hidden md:block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-[10px] uppercase font-bold tracking-widest border-b border-slate-800 select-none">
                  <th className="px-5 py-4 w-40">Müşteri Plaka</th>
                  <th className="px-5 py-4">Araç / Özel Sektör</th>
                  <th className="px-5 py-4">Yapılan Tamirat Bilgisi</th>
                  <th className="px-5 py-4">Kabul Tarihi</th>
                  <th className="px-5 py-4 text-right">Tutar</th>
                  <th className="px-5 py-4 w-52 text-center">Durum Güncelle / İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-800">
                {filteredVehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/80 transition duration-150">
                    
                    {/* TR License Panel */}
                    <td className="px-5 py-4">
                      <div className="inline-flex h-8 border-1.5 border-slate-800 rounded bg-white text-slate-950 font-bold overflow-hidden">
                        <div className="bg-blue-600 text-white flex flex-col justify-center px-1 text-[7px] font-mono leading-none select-none">
                          <span className="font-extrabold text-[8px]">TR</span>
                        </div>
                        <div className="flex items-center px-2.5 text-xs font-mono tracking-wider font-extrabold uppercase select-all">
                          {v.plaka}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-black text-slate-950">{v.marka} {v.model}</p>
                      <p className="text-xs text-slate-500 font-bold">{v.telefon || 'Telefon Girilmedi'}</p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="max-w-[280px] break-words">
                        <p className="text-slate-700 leading-snug">{v.islem}</p>
                        {v.notlar && (
                          <span className="text-[10px] text-amber-800 font-bold bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded inline-block mt-1">
                            Usta Notu: {v.notlar}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-500 font-mono text-xs">
                      <p>Kabul: {formatDate(v.girisTarihi)}</p>
                      {v.guncellemeTarihi !== v.girisTarihi && (
                        <p className="text-indigo-700 mt-0.5">Upt: {formatDate(v.guncellemeTarihi)}</p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-right text-slate-950 font-mono font-black text-sm">
                      {formatPrice(v.tutar)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2 text-xs">
                        
                        {/* Interactive quick status stepper */}
                        <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                          <button
                            onClick={() => onStatusChange(v.id, 'Beklemede')}
                            className={`cursor-pointer px-1.5 py-1 text-[10px] rounded-md font-extrabold transition ${
                              v.durum === 'Beklemede' ? 'bg-amber-100 text-amber-800' : 'text-slate-400'
                            }`}
                            title="Sıraya Al"
                          >
                            Usta Sırada
                          </button>
                          <button
                            onClick={() => onStatusChange(v.id, 'İşlemde')}
                            className={`cursor-pointer px-1.5 py-1 text-[10px] rounded-md font-extrabold transition ${
                              v.durum === 'İşlemde' ? 'bg-orange-100 text-orange-850' : 'text-slate-400'
                            }`}
                            title="Lifte Al"
                          >
                            Liftte
                          </button>
                          <button
                            onClick={() => onStatusChange(v.id, 'Hazır')}
                            className={`cursor-pointer px-1.5 py-1 text-[10px] rounded-md font-extrabold transition ${
                              v.durum === 'Hazır' ? 'bg-blue-100 text-blue-800' : 'text-slate-400'
                            }`}
                            title="Yol Testi"
                          >
                            Testte
                          </button>
                        </div>

                        {/* Controls */}
                        <button
                          onClick={() => onPrintSelect(v)}
                          className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg p-2 transition"
                          title="Faturayı / Servis Fişini Yazdır"
                        >
                          <Printer className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => onEdit(v)}
                          className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg p-2 transition"
                          title="Düzenle"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => {
                            if (confirm(`${v.plaka} plakalı aracın kaydını silmek istediğinize emin misiniz?`)) {
                              onDelete(v.id);
                            }
                          }}
                          className="cursor-pointer bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg p-2 transition"
                          title="Sil"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE LIST DECK (XS) */}
          <div className="md:hidden space-y-3">
            {filteredVehicles.map((v) => (
              <div 
                key={v.id} 
                className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3 transition duration-150 active:bg-slate-50/50"
              >
                <div className="flex items-center justify-between">
                  {/* TR Plate */}
                  <div className="inline-flex h-8 border-1.5 border-slate-800 rounded bg-white text-slate-950 font-bold overflow-hidden">
                    <div className="bg-blue-600 text-white flex flex-col justify-center px-1 text-[7px] font-mono leading-none select-none">
                      <span className="font-extrabold text-[8px]">TR</span>
                    </div>
                    <div className="flex items-center px-2 text-xs font-mono tracking-wider font-extrabold uppercase">
                      {v.plaka}
                    </div>
                  </div>

                  {getStatusBadge(v.durum)}
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded bg-slate-100 text-slate-700 font-extrabold shrink-0 text-xs">
                    {v.marka.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900">{v.marka} {v.model}</h3>
                    <p className="text-xs text-slate-500 font-bold flex items-center gap-1">
                      <span>Müşteri:</span> {v.telefon || 'Girilmedi'}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 text-xs leading-relaxed text-slate-700">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Yapılan İşlem</span>
                  <p className="font-semibold text-slate-800 leading-snug">{v.islem}</p>
                  {v.notlar && (
                    <p className="mt-1.5 text-slate-500 italic border-t border-slate-100 pt-1.5">
                      <strong>Not:</strong> {v.notlar}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-3">
                  <div className="text-slate-500 font-mono text-[10px]">
                    <span className="block">⏱️ Kabul: {formatDate(v.girisTarihi)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-bold leading-none mb-0.5">Servis Tutarı</span>
                    <span className="text-base font-black font-mono text-slate-950">{formatPrice(v.tutar)}</span>
                  </div>
                </div>

                {/* Mobile control rows: Giant tap sizes */}
                <div className="flex flex-col gap-2 border-t border-slate-100 pt-3 select-none">
                  
                  {/* Status Stepper on mobile */}
                  <div className="flex rounded-xl border border-slate-200 p-0.5 bg-slate-50 justify-stretch grow">
                    <button
                      onClick={() => onStatusChange(v.id, 'Beklemede')}
                      className={`cursor-pointer flex-1 text-[11px] py-1.5 rounded-lg font-black transition ${
                        v.durum === 'Beklemede' ? 'bg-amber-100 text-amber-800' : 'text-slate-400'
                      }`}
                    >
                      Sırada
                    </button>
                    <button
                      onClick={() => onStatusChange(v.id, 'İşlemde')}
                      className={`cursor-pointer flex-1 text-[11px] py-1.5 rounded-lg font-black transition ${
                        v.durum === 'İşlemde' ? 'bg-orange-100 text-orange-850' : 'text-slate-400'
                      }`}
                    >
                      Lifte
                    </button>
                    <button
                      onClick={() => onStatusChange(v.id, 'Hazır')}
                      className={`cursor-pointer flex-1 text-[11px] py-1.5 rounded-lg font-black transition ${
                        v.durum === 'Hazır' ? 'bg-blue-100 text-blue-800' : 'text-slate-400'
                      }`}
                    >
                      Testte
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    <button
                      onClick={() => onPrintSelect(v)}
                      className="cursor-pointer col-span-2 flex items-center justify-center gap-1 rounded-xl bg-slate-950 py-2.5 text-xs font-black text-white hover:bg-slate-800 transition shadow-xs"
                    >
                      <Printer className="h-4 w-4" /> Fiş Bas
                    </button>

                    <button
                      onClick={() => onEdit(v)}
                      className="cursor-pointer flex items-center justify-center rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 transition"
                    >
                      <Edit2 className="h-4 w-4" /> Düzenle
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`${v.plaka} plakalı aracın kaydını silmek istediğinize emin misiniz?`)) {
                          onDelete(v.id);
                        }
                      }}
                      className="cursor-pointer flex items-center justify-center rounded-xl bg-rose-50 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-100 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>
        </>
      )}

    </div>
  );
}
