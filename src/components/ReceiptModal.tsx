/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { X, Printer, Phone, Calendar, ClipboardList, ShieldAlert, Award, FileText } from 'lucide-react';
import { VehicleRecord, UstaUser } from '../types';

interface ReceiptModalProps {
  vehicle: VehicleRecord;
  user: UstaUser;
  onClose: () => void;
}

export default function ReceiptModal({ vehicle, user, onClose }: ReceiptModalProps) {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const originalTitle = document.title;
    document.title = `Servis_Fisi_${vehicle.plaka.replace(/\s+/g, '_')}`;
    window.print();
    document.title = originalTitle;
  };

  const formatPrice = (price?: number) => {
    if (price === undefined) return 'Belirtilmedi';
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(price);
  };

  const formatDate = (isoStr: string) => {
    try {
      return new Date(isoStr).toLocaleString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm print:relative print:inset-0 print:bg-white print:p-0 print:backdrop-blur-none" id="receipt-modal-bg">
      <div className="flex flex-col w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 print:shadow-none print:rounded-none print:w-full print:max-w-none">
        
        {/* Header (Hidden when printing) */}
        <div className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white print:hidden">
          <div className="flex items-center gap-2">
            <Printer className="h-5 w-5 text-yellow-500" />
            <span className="font-bold text-sm tracking-wide">Müşteri Servis / Bilgi Fişi</span>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Receipt Content Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-100 print:bg-white print:p-0">
          
          <div 
            ref={receiptRef} 
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm font-sans text-slate-800 text-sm max-w-sm mx-auto print:border-0 print:shadow-none print:p-4 print:mx-0 print:w-full"
          >
            
            {/* Shop Header */}
            <div className="text-center border-b border-dashed border-slate-300 pb-4">
              <div className="inline-flex items-center justify-center p-2 rounded-full bg-slate-900 text-yellow-400 mb-2 print:border print:border-black">
                <FileText className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">{user.isyeriAdi}</h2>
              <p className="text-xs text-slate-500 mt-0.5 font-bold">USTA: {user.ustaAdi}</p>
              {user.telNo && (
                <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-600 font-semibold font-mono">
                  <Phone className="h-3 w-3" />
                  <span>İlt: {user.telNo}</span>
                </div>
              )}
            </div>

            {/* Ticket Metadata */}
            <div className="mt-4 flex justify-between text-[11px] font-mono text-slate-500 border-b border-dashed border-slate-200 pb-2">
              <span>FİŞ NO: #SF-{vehicle.id.slice(-6).toUpperCase()}</span>
              <span>Tarih: {new Date().toLocaleDateString('tr-TR')}</span>
            </div>

            {/* Vehicle Plate Highlight (Sanayi Style Blue TR Box!) */}
            <div className="my-4 flex items-center justify-center">
              <div className="flex h-11 border-2 border-slate-800 rounded bg-white text-slate-900 font-bold overflow-hidden" style={{ minWidth: '180px' }}>
                <div className="bg-blue-600 text-white flex flex-col items-center justify-center px-1 text-[9px] font-mono leading-none select-none">
                  <span className="font-extrabold text-[10px]">TR</span>
                </div>
                <div className="flex-1 flex items-center justify-center px-4 text-center font-mono tracking-wider font-extrabold text-lg uppercase">
                  {vehicle.plaka}
                </div>
              </div>
            </div>

            {/* Client Info Grid */}
            <div className="mt-4 space-y-2 border-b border-dashed border-slate-200 pb-3">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium font-bold">Müşteri / Tel:</span>
                <span className="font-bold text-slate-900 text-right">{vehicle.telefon || 'Cari Müşteri'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Araç Künyesi:</span>
                <span className="font-bold text-slate-900 text-right">{vehicle.marka} {vehicle.model}</span>
              </div>
            </div>

            {/* Operations Section */}
            <div className="mt-4 space-y-2 border-b border-dashed border-slate-200 pb-3">
              <div className="flex items-center gap-1 text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                <ClipboardList className="h-3 w-3" />
                <span>Yapılan İşlem Detayı</span>
              </div>
              <div className="p-2.5 rounded bg-slate-50 text-xs font-medium text-slate-700 leading-relaxed min-h-[40px] border border-slate-100 print:bg-white print:border-0 print:p-0">
                {vehicle.islem}
              </div>
              {vehicle.notlar && (
                <p className="text-[11px] text-slate-500 italic mt-1 leading-snug">
                  <b>Usta Notu:</b> {vehicle.notlar}
                </p>
              )}
            </div>

            {/* Entry / Exit Dates */}
            <div className="mt-3 text-xs space-y-1.5 border-b border-dashed border-slate-200 pb-3 font-mono text-slate-600">
              <div className="flex justify-between">
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Giriş Tarihi:</span>
                <span>{formatDate(vehicle.girisTarihi)}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Servis Durumu:</span>
                <span className="uppercase text-[11px] text-indigo-700">{vehicle.durum}</span>
              </div>
            </div>

            {/* Total Balance Sheet */}
            <div className="mt-4 pt-1 flex items-center justify-between text-slate-950">
              <span className="text-xs font-black uppercase tracking-tight">KDV DAHİL TOPLAM:</span>
              <span className="text-lg font-black font-mono text-indigo-700 print:text-black">{formatPrice(vehicle.tutar)}</span>
            </div>

            {/* Disclaimer Guarantee Footer */}
            <div className="mt-6 border-t border-slate-200 pt-4 text-center text-[10px] text-slate-400 space-y-1">
              <p className="font-bold text-slate-500 flex items-center justify-center gap-1">
                <Award className="h-3 w-3 text-yellow-500 animate-bounce" /> 1 Yıl Parça ve İşçilik Garantisi
              </p>
              <p className="leading-tight">
                Değişen tüm malzemeler ve yapılan tamirat esnaf güvencesi altındadır. Hayırlı yolculuklar dileriz.
              </p>
            </div>

          </div>

          {/* Quick instructions (Hidden in Print) */}
          <div className="mt-4 max-w-sm mx-auto bg-amber-50 rounded-xl border border-amber-200 p-4 font-sans text-xs text-amber-900 flex gap-2 leading-relaxed print:hidden">
            <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Termal Yazıcı Uyumlu:</p>
              <p className="mt-1">
                Önizlemesini yaptığınız bu servis fişi **80mm Termal Slip Rulo Yazıcıları** ile tam uyumlu olacak biçimde tasarlanmıştır. "Yazdır" dediğinizde tarayıcının yazdırma ekranından slip makinenizi seçip doğrudan fiş çıkartabilirsiniz.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Drawer Control Bar */}
        <div className="bg-slate-50 border-t border-slate-200 px-5 py-3.5 flex items-center justify-end gap-3 print:hidden">
          <button
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition flex items-center gap-1.5"
          >
            Kapat
          </button>
          <button
            onClick={handlePrint}
            className="cursor-pointer rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 focus:ring-4 focus:ring-slate-200 transition flex items-center gap-2 shadow-md hover:scale-[1.01] active:scale-[0.99]"
          >
            <Printer className="h-4.5 w-4.5 text-yellow-500" />
            Fişi Yazdır (Print)
          </button>
        </div>

      </div>
    </div>
  );
}
