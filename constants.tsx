
import { WasteBank, WasteStat, PlasticType, UpcycleIdea } from './types';

export const BANDUNG_WASTE_BANKS: WasteBank[] = [
  {
    id: '1',
    name: 'Bank Sampah Resik (Pusat)',
    address: 'Jl. Sadang Serang No. 17',
    district: 'Coblong',
    lat: -6.8903,
    lng: 107.6251,
    contact: '0812-xxxx-xxxx'
  },
  {
    id: '2',
    name: 'Bank Sampah Induk Kota Bandung',
    address: 'Jl. Babakan Siliwangi No. 7',
    district: 'Coblong',
    lat: -6.8858,
    lng: 107.6094,
    contact: '022-xxxxxx'
  },
  {
    id: '3',
    name: 'Bank Sampah Hijau Lestari',
    address: 'Jl. Cicukang No. 5',
    district: 'Arcamanik',
    lat: -6.9147,
    lng: 107.6845,
    contact: '0813-xxxx-xxxx'
  },
  {
    id: '4',
    name: 'Bank Sampah Bersemi',
    address: 'Komp. Griya Cempaka Arum',
    district: 'Gedebage',
    lat: -6.9458,
    lng: 107.6970,
  },
  {
    id: '5',
    name: 'Bank Sampah Mandiri 07',
    address: 'Jl. Cikutra No. 122',
    district: 'Cibeunying Kidul',
    lat: -6.8980,
    lng: 107.6360,
  }
];

export const MONTHLY_WASTE_STATS: WasteStat[] = [
  { month: 'Jan', tonnage: 1550, plasticPercentage: 16 },
  { month: 'Feb', tonnage: 1520, plasticPercentage: 17 },
  { month: 'Mar', tonnage: 1600, plasticPercentage: 18 },
  { month: 'Apr', tonnage: 1650, plasticPercentage: 20 },
  { month: 'May', tonnage: 1700, plasticPercentage: 22 },
  { month: 'Jun', tonnage: 1680, plasticPercentage: 19 },
];

export const PLASTIC_TYPES: PlasticType[] = [
  {
    code: 1,
    name: 'PET (Polyethylene Terephthalate)',
    description: 'Biasa digunakan untuk botol air mineral, botol jus, dan wadah makanan.',
    recyclability: 'Tinggi',
    examples: ['Botol Air', 'Botol Soda', 'Wadah Selai'],
    color: '#1d4ed8'
  },
  {
    code: 2,
    name: 'HDPE (High-Density Polyethylene)',
    description: 'Plastik yang lebih kaku, digunakan untuk botol deterjen, susu, dan shampoo.',
    recyclability: 'Tinggi',
    examples: ['Botol Susu', 'Botol Deterjen', 'Mainan'],
    color: '#1e40af'
  },
  {
    code: 3,
    name: 'PVC (Polyvinyl Chloride)',
    description: 'Digunakan untuk pipa air, ubin, dan kabel listrik.',
    recyclability: 'Rendah/Sulit',
    examples: ['Pipa PVC', 'Kabel', 'Tirai Kamar Mandi'],
    color: '#9333ea'
  },
  {
    code: 4,
    name: 'LDPE (Low-Density Polyethylene)',
    description: 'Plastik fleksibel untuk kantong belanja dan pembungkus makanan.',
    recyclability: 'Sedang',
    examples: ['Kantong Kresek', 'Cling Wrap', 'Botol Remas'],
    color: '#059669'
  },
  {
    code: 5,
    name: 'PP (Polypropylene)',
    description: 'Tahan panas, digunakan untuk tutup botol, sedotan, dan wadah yogurt.',
    recyclability: 'Tinggi',
    examples: ['Tutup Botol', 'Wadah Makanan', 'Sedotan'],
    color: '#d97706'
  }
];

export const UPCYCLE_IDEAS: UpcycleIdea[] = [
  {
    id: 'u1',
    title: 'Pot Tanaman Gantung Vertikal',
    material: 'Plastik',
    difficulty: 'Mudah',
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=800',
    steps: ['Cuci botol PET bekas', 'Lubangi bagian tengah', 'Isi dengan media tanam', 'Gantung di pagar rumah']
  },
  {
    id: 'u2',
    title: 'Organizer Meja Estetik',
    material: 'Logam',
    difficulty: 'Mudah',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800',
    steps: ['Gunakan kaleng bekas makanan', 'Bersihkan pinggiran tajam', 'Cat dengan warna favorit', 'Gunakan untuk alat tulis']
  },
  {
    id: 'u3',
    title: 'Lampu Hias Industrial',
    material: 'Kaca',
    difficulty: 'Sedang',
    image: 'https://images.unsplash.com/photo-1542736667-069246bdf6d7?auto=format&fit=crop&q=80&w=800',
    steps: ['Gunakan botol kaca selai', 'Masukkan lampu LED kawat', 'Hias dengan tali rami', 'Sempurna untuk lampu tidur']
  },
  {
    id: 'u4',
    title: 'Pemisah Laci Kardus',
    material: 'Kertas',
    difficulty: 'Mudah',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800',
    steps: ['Ukur kedalaman laci', 'Potong kardus bekas', 'Rakit menjadi sekat-sekat', 'Laci jadi rapi seketika']
  },
  {
    id: 'u5',
    title: 'Terrarium Botol Minimalis',
    material: 'Kaca',
    difficulty: 'Sedang',
    image: 'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=800',
    steps: ['Gunakan toples kaca besar', 'Masukan batu kerikil & tanah', 'Tanam sukulen kecil', 'Tutup untuk ekosistem mandiri']
  }
];
