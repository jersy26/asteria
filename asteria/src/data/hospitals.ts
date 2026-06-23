export interface Hospital {
  id: string
  name: string
  address: string
  lat: number
  lng: number
  phone: string
  hasPsychUnit: boolean
}

// ⚠️ PLACEHOLDER DATA ONLY — do not use in production.
// Every entry must be manually verified (call or official source) before real data is added.
// Wrong hospital info in a crisis app causes real harm.
export const hospitals: Hospital[] = [
  {
    id: 'placeholder-1',
    name: 'Placeholder Hospital A',
    address: 'TBD — verify before hardcoding',
    lat: 14.5995,
    lng: 120.9842,
    phone: 'TBD',
    hasPsychUnit: false,
  },
  {
    id: 'placeholder-2',
    name: 'Placeholder Hospital B',
    address: 'TBD — verify before hardcoding',
    lat: 14.6091,
    lng: 121.0223,
    phone: 'TBD',
    hasPsychUnit: false,
  },
]
