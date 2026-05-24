/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VehicleRecord, ServiceStatus, UstaUser } from './types';

export const POPULAR_BRANDS = [
  'Fiat',
  'Renault',
  'Volkswagen',
  'Ford',
  'Hyundai',
  'Toyota',
  'Peugeot',
  'Opel',
  'Citroën',
  'Honda',
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Dacia',
  'Skoda'
];

export const BRAND_MODELS: Record<string, string[]> = {
  'Fiat': ['Egea', 'Doblo', 'Fiorino', 'Linea', 'Punto', 'Ducato'],
  'Renault': ['Clio', 'Megane', 'Symbol', 'Kangoo', 'Master', 'Fluence'],
  'Volkswagen': ['Golf', 'Passat', 'Polo', 'Caddy', 'Transporter', 'Jetta'],
  'Ford': ['Focus', 'Transit', 'Courier', 'Fiesta', 'Ranger', 'Mondeo'],
  'Hyundai': ['i20', 'i30', 'Accent Blue', 'Tucson', 'Getz', 'Staria'],
  'Toyota': ['Corolla', 'Yaris', 'Hilux', 'Auris', 'Rav4', 'C-HR'],
  'Peugeot': ['206', '301', '3008', '2008', 'Boxer', 'Partner'],
  'Opel': ['Astra', 'Corsa', 'Insignia', 'Mokka', 'Combo', 'Vectra'],
  'Citroën': ['C-Elysée', 'C3', 'Berlingo', 'C4', 'Jumper'],
  'Honda': ['Civic', 'Jazz', 'CR-V', 'City', 'Accord'],
  'BMW': ['3 Serisi', '5 Serisi', '1 Serisi', 'X5', '320d'],
  'Mercedes-Benz': ['C-Serisi', 'E-Serisi', 'Sprinter', 'Vito', 'A-Serisi'],
  'Audi': ['A3', 'A4', 'A6', 'Q3', 'Q5'],
  'Dacia': ['Duster', 'Sandero', 'Logan', 'Lodgy', 'Dokker'],
  'Skoda': ['Octavia', 'Superb', 'Fabia', 'Rapid', 'Kamiq']
};

export const COMMON_OPERATIONS = [
  'Yağ Filtresi & Periyodik Bakım',
  'Ön/Arka Fren Disk ve Balata Değişimi',
  'Debriyaj Baskı Balata Seti Değişimi',
  'Triger Seti & Devirdaim Değişimi',
  'Klima Gazı Enjeksiyonu & Detaylı Temizlik',
  'Ön Amortisör ve Alt Takım Revizyonu',
  'Marş Motoru / Şarj Dinamosu Tamiri',
  'Kaporta Boyasız Göçük Düzeltme (PDR)',
  'LPG Gaz Ayarı & Filtre Değişimi',
  'Far Parlatma ve Ampul Değişimleri',
  'Bilgisayarlı Arıza Tespit & Beyin Testi',
  'EGR & Partikül Filtre (DPF) Temizliği',
  'Rot-Balans Ayarı ve Lastik Değişimi'
];

export function generateRandomPlate(): string {
  const cities = ['34', '06', '35', '16', '07', '41', '38', '54', '61'];
  const letters = ['ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PRS', 'TUV', 'XYZ', 'TR'];
  const randomCity = cities[Math.floor(Math.random() * cities.length)];
  const randomLetters = letters[Math.floor(Math.random() * letters.length)];
  const randomNumber = Math.floor(Math.random() * 8999) + 1000;
  return `${randomCity} ${randomLetters} ${randomNumber}`;
}

// Generate realistic Turkish default records for testing
export function generateInitialDemoRecords(ustaId: string): VehicleRecord[] {
  const now = new Date();
  
  const record1: VehicleRecord = {
    id: 'demo-1',
    plaka: '34 ESNAF 55',
    marka: 'Fiat',
    model: 'Doblo',
    islem: 'Yağ Filtresi & Periyodik Bakım (Castrol 5W-30 Motor Yağı kullanıldı)',
    telefon: '0532 456 78 90',
    girisTarihi: new Date(now.getTime() - 4 * 3600 * 1000).toISOString(), // 4 hours ago
    guncellemeTarihi: new Date(now.getTime() - 4 * 3600 * 1000).toISOString(),
    tutar: 3800,
    durum: 'İşlemde',
    notlar: 'Karter tapası yenilendi. Bir sonraki bakım 10 Bin KM sonra.',
    ustaId
  };

  const record2: VehicleRecord = {
    id: 'demo-2',
    plaka: '06 USTA 123',
    marka: 'Volkswagen',
    model: 'Passat',
    islem: 'Ön/Arka Fren Disk ve Balata Değişimi (TRW Marka)',
    telefon: '0544 321 09 87',
    girisTarihi: new Date(now.getTime() - 24 * 3600 * 1000).toISOString(),
    guncellemeTarihi: new Date(now.getTime() - 24 * 3600 * 1000).toISOString(),
    tutar: 7400,
    durum: 'Hazır',
    notlar: 'Diskler tornalandı, balatalar sıfır takıldı. Rodaj bilgisi verildi.',
    ustaId
  };

  const record3: VehicleRecord = {
    id: 'demo-3',
    plaka: '35 HOROZ 99',
    marka: 'Renault',
    model: 'Clio',
    islem: 'Triger Seti & Devirdaim Değişimi (Gates marka set takıldı)',
    telefon: '0505 888 77 66',
    girisTarihi: new Date(now.getTime() - 48 * 3600 * 1000).toISOString(),
    guncellemeTarihi: new Date(now.getTime() - 36 * 3600 * 1000).toISOString(),
    tutar: 11250,
    durum: 'Teslim Edildi',
    notlar: 'Antifriz yenilendi (Organik Kırmızı). Eski triger kayışı teslim edildi.',
    ustaId
  };

  const record4: VehicleRecord = {
    id: 'demo-4',
    plaka: '16 CNC 45',
    marka: 'Ford',
    model: 'Courier',
    islem: 'Rot-Balans Ayarı ve Ön Amortisör Değişimi',
    telefon: '0555 123 45 67',
    girisTarihi: new Date(now.getTime() - 1 * 3600 * 1000).toISOString(),
    guncellemeTarihi: new Date(now.getTime() - 1 * 3600 * 1000).toISOString(),
    tutar: 4900,
    durum: 'Beklemede',
    notlar: 'Ön sol amortisör patlaktı, çift olarak Monroe marka ile değiştirildi.',
    ustaId
  };

  return [record1, record2, record3, record4];
}

// Simulated Local Storage Database for Easy Demo and Vercel Deployment
export const StorageDB = {
  getVehicles: (ustaId: string): VehicleRecord[] => {
    try {
      const stored = localStorage.getItem(`oto_vehicles_v2_${ustaId}`);
      if (!stored) {
        const demos = generateInitialDemoRecords(ustaId);
        localStorage.setItem(`oto_vehicles_v2_${ustaId}`, JSON.stringify(demos));
        return demos;
      }
      return JSON.parse(stored);
    } catch (e) {
      console.error('Error fetching vehicles:', e);
      return [];
    }
  },

  setVehicles: (ustaId: string, vehicles: VehicleRecord[]): void => {
    try {
      localStorage.setItem(`oto_vehicles_v2_${ustaId}`, JSON.stringify(vehicles));
    } catch (e) {
      console.error('Error setting vehicles:', e);
    }
  },

  addVehicle: (ustaId: string, vehicle: Omit<VehicleRecord, 'id' | 'ustaId' | 'girisTarihi' | 'guncellemeTarihi'>): VehicleRecord => {
    const list = StorageDB.getVehicles(ustaId);
    const nowStr = new Date().toISOString();
    const newRecord: VehicleRecord = {
      ...vehicle,
      id: 'v-' + Math.random().toString(36).substring(2, 9),
      ustaId,
      girisTarihi: nowStr,
      guncellemeTarihi: nowStr
    };
    list.unshift(newRecord);
    StorageDB.setVehicles(ustaId, list);
    return newRecord;
  },

  updateVehicle: (ustaId: string, updated: VehicleRecord): void => {
    const list = StorageDB.getVehicles(ustaId);
    const idx = list.findIndex(v => v.id === updated.id);
    if (idx !== -1) {
      const merged = {
        ...updated,
        guncellemeTarihi: new Date().toISOString()
      };
      list[idx] = merged;
      StorageDB.setVehicles(ustaId, list);
    }
  },

  deleteVehicle: (ustaId: string, id: string): void => {
    const list = StorageDB.getVehicles(ustaId);
    const filtered = list.filter(v => v.id !== id);
    StorageDB.setVehicles(ustaId, filtered);
  }
};
