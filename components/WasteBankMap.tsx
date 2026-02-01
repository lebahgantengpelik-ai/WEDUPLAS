
import React, { useState, useMemo } from 'react';
import { BANDUNG_WASTE_BANKS } from '../constants';
import { WasteBank } from '../types';

const WasteBankMap: React.FC = () => {
  const [selectedBank, setSelectedBank] = useState<WasteBank | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBanks = useMemo(() => {
    return BANDUNG_WASTE_BANKS.filter(bank => 
      bank.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      bank.district.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Bandung Lat/Lng Bounds for relative positioning
  const bounds = {
    minLat: -6.96,
    maxLat: -6.87,
    minLng: 107.58,
    maxLng: 107.72
  };

  const getRelativePosition = (lat: number, lng: number) => {
    // Inverse lerp to get percentage (Lat is Y, Lng is X)
    // Note: Latitudes are negative, so we adjust to flip Y axis
    const top = ((lat - bounds.maxLat) / (bounds.minLat - bounds.maxLat)) * 100;
    const left = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    return { top: `${Math.max(5, Math.min(95, top))}%`, left: `${Math.max(5, Math.min(95, left))}%` };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Jejaring Bank Sampah</h2>
        <p className="text-slate-500 font-medium">Temukan lokasi penukaran sampah plastik terdekat di wilayah Anda melalui peta interaktif kami.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 h-[750px]">
        {/* List Section */}
        <div className="w-full lg:w-[400px] flex flex-col bg-white rounded-[32px] shadow-xl shadow-emerald-900/5 border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50">
            <div className="relative group">
              <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors"></i>
              <input 
                type="text" 
                placeholder="Cari kecamatan atau nama bank..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none font-medium text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex-grow overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {filteredBanks.length > 0 ? (
              filteredBanks.map(bank => (
                <button 
                  key={bank.id}
                  onClick={() => setSelectedBank(bank)}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border ${
                    selectedBank?.id === bank.id 
                      ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-200' 
                      : 'bg-white border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className={`font-bold leading-tight ${selectedBank?.id === bank.id ? 'text-white' : 'text-slate-800'}`}>
                      {bank.name}
                    </h4>
                    {selectedBank?.id === bank.id && <i className="fas fa-check-circle animate-in zoom-in duration-300"></i>}
                  </div>
                  <p className={`text-xs mb-3 line-clamp-1 ${selectedBank?.id === bank.id ? 'text-emerald-100' : 'text-slate-500'}`}>
                    {bank.address}
                  </p>
                  <div className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter ${
                    selectedBank?.id === bank.id ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    <i className="fas fa-location-arrow mr-1.5"></i>
                    {bank.district}
                  </div>
                </button>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                  <i className="fas fa-map-marker-alt text-2xl"></i>
                </div>
                <p className="text-slate-500 font-bold text-sm italic">Henteu mendak lokasi...</p>
                <button onClick={() => setSearchTerm('')} className="mt-2 text-emerald-600 font-bold text-xs uppercase underline">Tampilkan Semua</button>
              </div>
            )}
          </div>
        </div>

        {/* Visualization/Map Section */}
        <div className="flex-grow bg-white border border-slate-200 rounded-[40px] relative overflow-hidden shadow-2xl">
          {/* Stylized Grid Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:32px_32px]"></div>
          
          {/* Simulated Map Canvas */}
          <div className="absolute inset-0 transition-all duration-700 ease-in-out" style={{ 
            transform: selectedBank ? 'scale(1.2) translateY(-2%)' : 'scale(1)',
          }}>
            {/* Markers Container */}
            <div className="absolute inset-0 p-12">
              {BANDUNG_WASTE_BANKS.map((bank) => {
                const pos = getRelativePosition(bank.lat, bank.lng);
                const isSelected = selectedBank?.id === bank.id;
                
                return (
                  <button
                    key={bank.id}
                    onClick={() => setSelectedBank(bank)}
                    className={`absolute group transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-10 ${isSelected ? 'scale-125 z-20' : 'hover:scale-110'}`}
                    style={{ top: pos.top, left: pos.left }}
                  >
                    {/* Tooltip on Hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      {bank.name}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                    </div>

                    {/* Pin Visual */}
                    <div className={`relative flex items-center justify-center transition-colors ${isSelected ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-500'}`}>
                      <i className="fas fa-map-marker-alt text-3xl drop-shadow-lg"></i>
                      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-2/3 w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-white opacity-0 group-hover:opacity-100'}`}></div>
                    </div>

                    {/* Pulse Effect for Selected */}
                    {isSelected && (
                      <div className="absolute inset-0 animate-ping bg-emerald-400 rounded-full opacity-20 scale-150"></div>
                    )}
                  </button>
                );
              })}
            </div>
            
            {/* Subtle Map Features (Decorative labels for Bandung areas) */}
            <div className="absolute top-1/4 left-1/4 text-slate-200 font-black text-4xl select-none rotate-[-12deg] tracking-widest opacity-20">COBLONG</div>
            <div className="absolute bottom-1/4 right-1/4 text-slate-200 font-black text-4xl select-none rotate-[8deg] tracking-widest opacity-20">GEDEBAGE</div>
          </div>

          {/* Details Overlay / Pop-up */}
          <div className="absolute inset-0 p-8 flex flex-col items-center justify-center pointer-events-none">
             {!selectedBank && (
               <div className="max-w-md animate-in fade-in zoom-in duration-700 text-center bg-white/80 backdrop-blur-sm p-10 rounded-[40px] border border-slate-100 shadow-xl pointer-events-auto">
                  <div className="w-20 h-20 bg-emerald-600 rounded-3xl shadow-xl flex items-center justify-center text-white mx-auto mb-8 animate-bounce">
                    <i className="fas fa-map-marked-alt text-3xl"></i>
                  </div>
                  <h3 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">Peta Visual Weduplas</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Klik marker pada peta atau pilih dari daftar untuk melihat detail operasional unit Bank Sampah.
                  </p>
               </div>
             )}
             
             {selectedBank && (
               <div className="bg-white p-8 md:p-10 rounded-[40px] shadow-2xl w-full max-w-lg text-left animate-in slide-in-from-bottom-12 duration-500 border border-slate-100 pointer-events-auto mt-auto mb-4">
                 <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-2">
                       <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Unit Aktif</span>
                       <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{selectedBank.district}</span>
                    </div>
                    <button onClick={() => setSelectedBank(null)} className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all flex items-center justify-center">
                      <i className="fas fa-times"></i>
                    </button>
                 </div>

                 <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight">{selectedBank.name}</h3>
                 <p className="text-slate-500 font-medium mb-8 text-sm leading-relaxed">{selectedBank.address}</p>
                 
                 <div className="grid grid-cols-2 gap-4 mb-8">
                   <div className="bg-slate-50 p-4 rounded-2xl">
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Telepon</p>
                     <p className="font-bold text-slate-800 text-xs">{selectedBank.contact || 'Hubungi DLH'}</p>
                   </div>
                   <div className="bg-slate-50 p-4 rounded-2xl">
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Operasional</p>
                     <p className="font-bold text-slate-800 text-xs">Senin - Jumat</p>
                   </div>
                 </div>

                 <div className="flex gap-3">
                   <a 
                     href={`https://www.google.com/maps/search/?api=1&query=${selectedBank.lat},${selectedBank.lng}`}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex-grow bg-emerald-600 text-white text-center py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all active:scale-95 flex items-center justify-center space-x-2"
                   >
                     <i className="fas fa-directions"></i>
                     <span>Petunjuk Arah</span>
                   </a>
                   <button className="w-14 h-14 rounded-2xl border-2 border-slate-100 text-slate-400 hover:border-emerald-500 hover:text-emerald-600 transition-all flex items-center justify-center">
                     <i className="fas fa-share-alt"></i>
                   </button>
                 </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteBankMap;
