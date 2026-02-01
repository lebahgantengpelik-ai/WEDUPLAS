
import React, { useState, useEffect } from 'react';

interface GameItem {
  id: number;
  name: string;
  icon: string;
  category: 'recyclable' | 'residue';
  description: string;
}

const WASTE_ITEMS: GameItem[] = [
  { id: 1, name: 'Botol Mineral', icon: 'fa-bottle-water', category: 'recyclable', description: 'PET (Kode 1) sangat mudah didaur ulang!' },
  { id: 2, name: 'Sedotan Plastik', icon: 'fa-whiskey-glass', category: 'residue', description: 'Sedotan sulit didaur ulang dan sering mencemari laut.' },
  { id: 3, name: 'Botol Shampoo', icon: 'fa-pump-soap', category: 'recyclable', description: 'HDPE (Kode 2) adalah plastik berkualitas tinggi untuk daur ulang.' },
  { id: 4, name: 'Pipa Air PVC', icon: 'fa-grip-lines', category: 'residue', description: 'PVC mengandung racun dan sangat sulit didaur ulang secara aman.' },
  { id: 5, name: 'Tutup Botol', icon: 'fa-circle-dot', category: 'recyclable', description: 'PP (Kode 5) kuat dan bisa dijadikan barang rumah tangga baru.' },
  { id: 6, name: 'Kantong Kresek', icon: 'fa-bag-shopping', category: 'residue', description: 'Kantong kresek tipis seringkali hanya jadi sampah residu.' },
  { id: 7, name: 'Wadah Makanan', icon: 'fa-box-open', category: 'recyclable', description: 'Plastik PP bening bernilai ekonomi tinggi di bank sampah.' },
];

const SortingGame: React.FC = () => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'result'>('idle');
  const [showGuide, setShowGuide] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setCurrentItemIndex(Math.floor(Math.random() * WASTE_ITEMS.length));
    setGameState('playing');
    setShowGuide(false);
  };

  const handleSort = (category: 'recyclable' | 'residue') => {
    const isCorrect = WASTE_ITEMS[currentItemIndex].category === category;
    
    if (isCorrect) {
      setScore(s => s + 10);
      setFeedback('correct');
    } else {
      setScore(s => Math.max(0, s - 5));
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setCurrentItemIndex(Math.floor(Math.random() * WASTE_ITEMS.length));
    }, 400);
  };

  useEffect(() => {
    let timer: number;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setGameState('result');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-[40px] shadow-2xl shadow-emerald-900/10 border border-slate-100 p-8 md:p-12 min-h-[500px] flex flex-col justify-center relative overflow-hidden">
        
        {/* Background Decorative Circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-50 rounded-full translate-x-1/2 translate-y-1/2 opacity-50"></div>

        {gameState === 'idle' && (
          <div className="animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 bg-emerald-600 rounded-3xl flex items-center justify-center text-white text-4xl mx-auto mb-8 shadow-xl shadow-emerald-200">
              <i className="fas fa-gamepad"></i>
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Sortir Cerdas Bandung</h2>
            <p className="text-slate-500 mb-10 max-w-sm mx-auto font-medium">
              Bantu Kang Resik memilah sampah plastik! Pahami kategorinya dan kumpulkan poin sebanyak mungkin.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={startGame}
                className="bg-emerald-600 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-100 transition-all active:scale-95"
              >
                Mulai Bermain
              </button>
              <button 
                onClick={() => setShowGuide(true)}
                className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-emerald-600 hover:text-emerald-600 transition-all"
              >
                Cara Bermain
              </button>
            </div>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="flex flex-col h-full items-center">
            {/* Header Game */}
            <div className="w-full flex justify-between items-center mb-12">
               <div className="bg-slate-100 px-6 py-3 rounded-2xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Skor</p>
                  <p className="text-2xl font-black text-emerald-600">{score}</p>
               </div>
               <div className={`px-6 py-3 rounded-2xl ${timeLeft <= 5 ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-slate-100 text-slate-600'}`}>
                  <p className="text-[10px] font-black opacity-50 uppercase tracking-widest">Waktu</p>
                  <p className="text-2xl font-black">{timeLeft}s</p>
               </div>
            </div>

            {/* Current Item */}
            <div className={`relative mb-16 transition-all duration-300 ${feedback === 'wrong' ? 'animate-shake' : feedback === 'correct' ? 'scale-110' : ''}`}>
               <div className={`w-40 h-40 md:w-56 md:h-56 rounded-[40px] flex flex-col items-center justify-center shadow-2xl transition-all ${
                 feedback === 'correct' ? 'bg-emerald-500 text-white' : 
                 feedback === 'wrong' ? 'bg-red-500 text-white' : 
                 'bg-white border-4 border-slate-50 text-slate-700'
               }`}>
                  <i className={`fas ${WASTE_ITEMS[currentItemIndex].icon} text-6xl md:text-8xl mb-4`}></i>
                  <p className="font-black text-sm uppercase tracking-widest">{WASTE_ITEMS[currentItemIndex].name}</p>
               </div>
               
               {feedback && (
                 <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center text-2xl">
                    {feedback === 'correct' ? (
                      <i className="fas fa-check text-emerald-500 animate-bounce"></i>
                    ) : (
                      <i className="fas fa-times text-red-500 animate-shake"></i>
                    )}
                 </div>
               )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-6 w-full max-w-md">
               <button 
                 onClick={() => handleSort('recyclable')}
                 className="group bg-white border-2 border-emerald-100 hover:border-emerald-600 hover:bg-emerald-600 p-6 rounded-3xl transition-all flex flex-col items-center space-y-3 shadow-lg shadow-emerald-900/5 active:scale-95"
               >
                  <i className="fas fa-recycle text-3xl text-emerald-600 group-hover:text-white"></i>
                  <span className="text-xs font-black uppercase tracking-tighter text-slate-500 group-hover:text-white">Daur Ulang Tinggi</span>
               </button>
               <button 
                 onClick={() => handleSort('residue')}
                 className="group bg-white border-2 border-slate-100 hover:border-slate-800 hover:bg-slate-800 p-6 rounded-3xl transition-all flex flex-col items-center space-y-3 shadow-lg shadow-slate-900/5 active:scale-95"
               >
                  <i className="fas fa-trash-can text-3xl text-slate-400 group-hover:text-white"></i>
                  <span className="text-xs font-black uppercase tracking-tighter text-slate-500 group-hover:text-white">Residu / Sulit</span>
               </button>
            </div>
          </div>
        )}

        {gameState === 'result' && (
          <div className="animate-in fade-in zoom-in duration-500">
             <div className="mb-8">
                <p className="text-[12px] font-black text-slate-400 uppercase tracking-widest mb-2">Permainan Selesai</p>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Skor Kamu: <span className="text-emerald-600">{score}</span></h2>
             </div>
             
             <div className="bg-emerald-50 p-8 rounded-[32px] border border-emerald-100 mb-10 text-left max-w-lg mx-auto">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white">
                    <i className="fas fa-award text-xl"></i>
                  </div>
                  <h4 className="font-bold text-emerald-900">Prestasi Wargi Bandung</h4>
                </div>
                <p className="text-emerald-700 text-sm leading-relaxed italic">
                  {score >= 100 ? '"Luar biasa! Kamu adalah Juara Kebersihan Bandung. Lanjutkan memilah di dunia nyata!"' : 
                   score >= 50 ? '"Bagus sekali! Kamu sudah paham cara memilah sampah. Yuk, terus tingkatkan!"' : 
                   '"Jangan menyerah! Teruslah belajar memilah agar Bandung semakin bersih dan nyaman."'}
                </p>
             </div>

             <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={startGame}
                  className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 shadow-xl transition-all active:scale-95"
                >
                  Main Lagi
                </button>
                <button 
                  onClick={() => setGameState('idle')}
                  className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-emerald-600 hover:text-emerald-600 transition-all active:scale-95"
                >
                  Menu Utama
                </button>
             </div>
          </div>
        )}

        {/* Instructions Guide Modal */}
        {showGuide && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in duration-300">
               <div className="p-8 md:p-12 overflow-y-auto">
                  <div className="flex justify-between items-center mb-8">
                     <h3 className="text-3xl font-black text-slate-900 tracking-tight">Panduan Memilah</h3>
                     <button 
                       onClick={() => setShowGuide(false)}
                       className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all flex items-center justify-center"
                     >
                        <i className="fas fa-times"></i>
                     </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                     <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
                        <div className="flex items-center space-x-3 mb-4">
                           <i className="fas fa-recycle text-emerald-600 text-xl"></i>
                           <h4 className="font-black text-emerald-900 text-sm uppercase">Daur Ulang Tinggi</h4>
                        </div>
                        <ul className="text-xs text-emerald-700 space-y-2 font-medium">
                           <li className="flex items-center"><i className="fas fa-check-circle mr-2 opacity-50"></i> Botol Plastik (PET)</li>
                           <li className="flex items-center"><i className="fas fa-check-circle mr-2 opacity-50"></i> Botol Sabun/Shampoo</li>
                           <li className="flex items-center"><i className="fas fa-check-circle mr-2 opacity-50"></i> Tutup Botol</li>
                           <li className="flex items-center"><i className="fas fa-check-circle mr-2 opacity-50"></i> Wadah Makanan PP</li>
                        </ul>
                     </div>

                     <div className="bg-slate-100 p-6 rounded-3xl border border-slate-200">
                        <div className="flex items-center space-x-3 mb-4">
                           <i className="fas fa-trash-can text-slate-500 text-xl"></i>
                           <h4 className="font-black text-slate-800 text-sm uppercase">Residu / Sulit</h4>
                        </div>
                        <ul className="text-xs text-slate-600 space-y-2 font-medium">
                           <li className="flex items-center"><i className="fas fa-times-circle mr-2 opacity-50"></i> Sedotan Plastik</li>
                           <li className="flex items-center"><i className="fas fa-times-circle mr-2 opacity-50"></i> Kantong Kresek</li>
                           <li className="flex items-center"><i className="fas fa-times-circle mr-2 opacity-50"></i> Pipa PVC</li>
                           <li className="flex items-center"><i className="fas fa-times-circle mr-2 opacity-50"></i> Kemasan Sachet</li>
                        </ul>
                     </div>
                  </div>

                  <div className="space-y-4 mb-10">
                     <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs flex-shrink-0">1</div>
                        <p className="text-slate-600 text-sm font-medium pt-1">Pilih kategori yang benar untuk sampah yang muncul di tengah layar.</p>
                     </div>
                     <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs flex-shrink-0">2</div>
                        <p className="text-slate-600 text-sm font-medium pt-1">Jawaban benar memberikan <span className="text-emerald-600 font-bold">+10 poin</span>.</p>
                     </div>
                     <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs flex-shrink-0">3</div>
                        <p className="text-slate-600 text-sm font-medium pt-1">Hati-hati! Jawaban salah akan mengurangi <span className="text-red-500 font-bold">-5 poin</span>.</p>
                     </div>
                  </div>

                  <button 
                    onClick={startGame}
                    className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-700 shadow-xl transition-all"
                  >
                    Ngartos, Hayu Main!
                  </button>
               </div>
            </div>
          </div>
        )}
      </div>

      {/* CSS for Shake Animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.2s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
};

export default SortingGame;
