
import React from 'react';
import { PLASTIC_TYPES } from '../constants';

const Education: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="mb-24 relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-50 -z-10 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase mb-4">
            Edukasi Publik Kota Bandung
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">
            Kenali Plastikmu,<br/>
            <span className="text-emerald-600">Sayangi Bandungmu.</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Tahukah Anda? Setiap hari Bandung menghasilkan ribuan ton sampah. 
            Langkah kecil dimulai dari mengenal jenis plastik yang kita gunakan setiap hari.
          </p>
        </div>
      </section>

      {/* Grid of Plastic Types */}
      <div className="mb-24">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center">
            <i className="fas fa-info-circle text-emerald-500 mr-3"></i>
            7 Kode Plastik Internasional
          </h3>
          <p className="hidden md:block text-sm font-bold text-slate-400 uppercase tracking-widest">Scroll untuk melihat</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PLASTIC_TYPES.map((type) => (
            <div 
              key={type.code} 
              className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-900/10 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden transform"
            >
              <div 
                className="absolute top-0 right-0 w-24 h-24 translate-x-1/3 -translate-y-1/3 opacity-10 rotate-12 group-hover:scale-125 group-hover:rotate-0 transition-transform duration-500"
                style={{ color: type.color }}
              >
                <i className="fas fa-recycle text-[120px]"></i>
              </div>
              
              <div className="flex items-center justify-between mb-8">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black shadow-inner transition-transform group-hover:scale-110" 
                  style={{ backgroundColor: `${type.color}15`, color: type.color }}
                >
                  {type.code}
                </div>
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter border transition-colors ${
                  type.recyclability === 'Tinggi' ? 'bg-green-50 text-green-700 border-green-100 group-hover:bg-green-100' : 
                  type.recyclability === 'Sedang' ? 'bg-amber-50 text-amber-700 border-amber-100 group-hover:bg-amber-100' : 
                  'bg-red-50 text-red-700 border-red-100 group-hover:bg-red-100'
                }`}>
                  Daur Ulang: {type.recyclability}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors">{type.name}</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed line-clamp-3">{type.description}</p>
              
              <div className="space-y-3 pt-6 border-t border-slate-50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sering Ditemukan Pada:</p>
                <div className="flex flex-wrap gap-2">
                  {type.examples.map((ex, idx) => (
                    <span key={idx} className="bg-slate-50 text-slate-600 px-3 py-1 rounded-lg text-xs font-semibold border border-slate-100 group-hover:border-emerald-100 group-hover:bg-emerald-50 transition-colors">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kang Pisman Call to Action */}
      <section className="bg-slate-900 rounded-[40px] p-8 md:p-16 text-white overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e3/Bandung_City_Logo.svg" alt="Bandung Logo" className="w-96 grayscale invert" />
        </div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              Gerakan <span className="text-emerald-400 italic">Kang Pisman</span>
            </h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed mb-10">
              <div className="flex gap-4">
                <div className="bg-emerald-500/20 w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-emerald-400 font-bold">K</div>
                <p><span className="text-white font-bold">Kurangi:</span> Hindari pemakaian plastik sekali pakai (kantong kresek, sedotan).</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-emerald-500/20 w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-emerald-400 font-bold">P</div>
                <p><span className="text-white font-bold">Pisahkan:</span> Pilah sampah dari rumah (Organik, Plastik, Residu).</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-emerald-500/20 w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-emerald-400 font-bold">M</div>
                <p><span className="text-white font-bold">Manfaatkan:</span> Tabung sampah plastik Anda di Bank Sampah terdekat.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-3xl">
                <p className="text-3xl font-black text-emerald-400">1.500+</p>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-1">Ton Sampah/Hari</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-3xl">
                <p className="text-3xl font-black text-emerald-400">150+</p>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-1">Bank Sampah Unit</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full">
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-500/20 rounded-[32px] blur-xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1000" 
                alt="Waste Management" 
                className="rounded-[32px] shadow-2xl relative z-10 w-full h-[400px] object-cover" 
              />
              <div className="absolute -bottom-6 -left-6 bg-emerald-600 p-6 rounded-3xl shadow-xl z-20">
                <p className="text-white font-black text-lg italic">"Wargi Bandung Juara, Bandung Bersih!"</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Education;
