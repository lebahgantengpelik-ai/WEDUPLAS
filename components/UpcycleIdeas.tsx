
import React, { useState } from 'react';
import { UPCYCLE_IDEAS } from '../constants';

const UpcycleIdeas: React.FC = () => {
  const [filter, setFilter] = useState<string>('Semua');
  const [selectedIdea, setSelectedIdea] = useState<typeof UPCYCLE_IDEAS[0] | null>(null);

  const materials = ['Semua', 'Plastik', 'Kertas', 'Logam', 'Kaca'];

  const filteredIdeas = filter === 'Semua' 
    ? UPCYCLE_IDEAS 
    : UPCYCLE_IDEAS.filter(i => i.material === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Kreativitas Tanpa Batas</h2>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
          Jangan langsung buang! Ubah sampah anorganik Anda menjadi barang fungsional dan estetik untuk rumah Anda.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {materials.map(m => (
          <button
            key={m}
            onClick={() => setFilter(m)}
            className={`px-6 py-2.5 rounded-2xl font-bold text-sm transition-all border ${
              filter === m 
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-200 scale-105' 
                : 'bg-white border-slate-200 text-slate-500 hover:border-emerald-500 hover:text-emerald-600'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {filteredIdeas.map((idea, index) => (
          <div 
            key={idea.id}
            onClick={() => setSelectedIdea(idea)}
            className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer animate-in fade-in slide-in-from-bottom-8"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={idea.image} 
                alt={idea.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                 <span className="text-white font-bold text-sm flex items-center">
                    Lihat Langkah <i className="fas fa-arrow-right ml-2"></i>
                 </span>
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest text-emerald-700 shadow-sm">
                {idea.material}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                 <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${
                   idea.difficulty === 'Mudah' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                 }`}>
                   {idea.difficulty}
                 </span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">{idea.title}</h3>
              <p className="text-slate-500 text-sm">Ketuk untuk panduan langkah demi langkah.</p>
            </div>
          </div>
        ))}
      </div>

      {/* Steps Modal */}
      {selectedIdea && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in duration-300">
            <div className="relative h-72">
               <img src={selectedIdea.image} className="w-full h-full object-cover" />
               <button 
                 onClick={() => setSelectedIdea(null)}
                 className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md text-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all shadow-xl"
               >
                 <i className="fas fa-times text-lg"></i>
               </button>
               <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white to-transparent">
                  <h3 className="text-3xl font-black text-slate-900">{selectedIdea.title}</h3>
               </div>
            </div>
            
            <div className="p-8 overflow-y-auto">
               <div className="flex items-center space-x-6 mb-8 pb-8 border-b border-slate-100">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-tools text-emerald-500"></i>
                    <span className="text-sm font-bold text-slate-600">Bahan: {selectedIdea.material}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-tachometer-alt text-amber-500"></i>
                    <span className="text-sm font-bold text-slate-600">Kesulitan: {selectedIdea.difficulty}</span>
                  </div>
               </div>

               <h4 className="text-lg font-black text-slate-800 mb-6 uppercase tracking-widest">Langkah-langkah:</h4>
               <div className="space-y-4">
                 {selectedIdea.steps.map((step, idx) => (
                   <div key={idx} className="flex items-start space-x-4 group">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-black text-sm flex-shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        {idx + 1}
                      </div>
                      <p className="text-slate-600 font-medium pt-1 leading-relaxed">{step}</p>
                   </div>
                 ))}
               </div>
               
               <div className="mt-12 p-6 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center space-x-4">
                  <div className="text-3xl text-emerald-600 opacity-50"><i className="fas fa-quote-left"></i></div>
                  <p className="text-emerald-800 text-sm font-medium italic leading-relaxed">
                    "Kreativitas Anda hari ini membantu Bandung bernapas lebih lega esok hari. Mari terus berkreasi!"
                  </p>
               </div>
            </div>
            
            <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
               <button 
                 onClick={() => setSelectedIdea(null)}
                 className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-600 transition-all active:scale-95 shadow-lg"
               >
                 Saya Mengerti
               </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="bg-emerald-600 rounded-[40px] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-emerald-900/20">
         <div className="max-w-xl">
            <h3 className="text-3xl font-black mb-4 tracking-tight">Punya ide upcycling lainnya?</h3>
            <p className="text-emerald-50 font-medium opacity-90 leading-relaxed">
               Bagikan hasil karya Anda ke komunitas Weduplas melalui media sosial dengan hashtag <span className="underline">#WeduplasBandung</span> dan <span className="underline">#KangPisman</span>. 
            </p>
         </div>
         <button className="bg-white text-emerald-600 px-8 py-5 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-emerald-50 shadow-xl transition-all active:scale-95 whitespace-nowrap">
            Kirim Karya Saya <i className="fas fa-paper-plane ml-2"></i>
         </button>
      </section>
    </div>
  );
};

export default UpcycleIdeas;
