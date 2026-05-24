/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MechanicType = 'oto_tamir' | 'kaporta_boya' | 'oto_elektrik' | 'lastik_balans' | 'diger';

export type VehicleStatus = 'beklemede' | 'islemde' | 'testte' | 'teslimat_bekliyor' | 'teslim_edildi';

export type ServiceStatus = 'Beklemede' | 'İşlemde' | 'Hazır' | 'Teslim Edildi';

export interface User {
  id: string;
  email?: string;
  shopName?: string;
  isyeriAdi?: string;
  ustaAdi?: string;
  phone?: string;
  telNo?: string;
  mechanicType?: MechanicType;
  createdAt?: string;
}

export type UstaUser = User;

export interface VehicleRecord {
  id: string;
  
  // English schema properties
  plate?: string;
  brand?: string;
  model?: string;
  operation?: string;
  ownerName?: string;
  ownerPhone?: string;
  entryDate?: string;
  exitDate?: string;
  price?: number;
  status?: VehicleStatus;
  notes?: string;
  createdBy?: string;

  // Turkish schema properties (Aliases for custom compatibility)
  plaka?: string;
  marka?: string;
  islem?: string;
  telefon?: string;
  girisTarihi?: string;
  durum?: ServiceStatus;
  tutar?: number;
  notlar?: string;
  ustaId?: string;
  guncellemeTarihi?: string;
}
