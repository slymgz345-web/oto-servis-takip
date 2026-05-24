/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RotateCw, Wrench, Flame, CheckCircle, TrendingUp, Sparkles } from 'lucide-react';
import { VehicleRecord } from '../types';

interface VehicleStatsProps {
  vehicles: VehicleRecord[];
}

export default function VehicleStats({ vehicles }: VehicleStatsProps) {
  const totalCount = vehicles.length;
  const pendingCount = vehicles.filter(v => v.durum === 'Beklemede').length;
  const workingCount = vehicles.filter(v => v.durum === 'İşlemde').length;
  const testingCount = vehicles.filter(v => v.durum === 'Hazır').length;
  const deliveredCount = vehicles.filter(v => v.durum === 'Teslim Edildi').length;

  const totalRevenue = vehicles.reduce((sum, v) => sum + (v.tutar || 0), 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <div id="vehicle-stats" className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 my-2 select-none">
      {/* Sırada */}
      <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider">Sırada Bekleyen</span>
          <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600 border border-amber-200">
            <RotateCw className="h-4 w-4" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-slate-900 font-mono tracking-tight">{pendingCount}</p>
        <span className="text-[10px] text-slate-400 mt-0.5 block font-bold">Bekleyen Araç Kabulü</span>
      </div>

      {/* Liftte */}
      <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider">Liftte / Onarım</span>
          <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600 border border-orange-200">
            <Wrench className="h-4 w-4" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-slate-900 font-mono tracking-tight">{workingCount}</p>
        <span className="text-[10px] text-slate-400 mt-0.5 block font-bold">Süreçteki Araçlar</span>
      </div>

      {/* Hazır */}
      <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider">Yol Testi / Hazır</span>
          <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
            <Flame className="h-4 w-4" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-slate-900 font-mono tracking-tight">{testingCount}</p>
        <span className="text-[10px] text-slate-400 mt-0.5 block font-bold">Onarımı Bitmişler</span>
      </div>

      {/* Teslim Edildi */}
      <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider">Teslim Edilen</span>
          <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200">
            <CheckCircle className="h-4 w-4" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-slate-900 font-mono tracking-tight">{deliveredCount}</p>
        <span className="text-[10px] text-slate-400 mt-0.5 block font-bold">Arşive Alınmış</span>
      </div>

      {/* Toplam Ciro */}
      <div className="col-span-2 md:col-span-1 bg-amber-50/50 p-4 rounded-2xl shadow-xs border border-amber-200 hover:shadow-md transition">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider">Kümülatif Ciro</span>
          <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-amber-500 text-white shadow-xs">
            <TrendingUp className="h-4 w-4" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-black text-amber-900 font-mono tracking-tight">{formatPrice(totalRevenue)}</p>
        <span className="text-[10px] text-amber-700 mt-0.5 block font-bold flex items-center gap-1">
          <Sparkles className="h-3 w-3 inline animate-pulse text-amber-500" /> Toplam {totalCount} araç kabulü
        </span>
      </div>
    </div>
  );
}
