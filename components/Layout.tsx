
import React from 'react';
import { Tab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Desktop Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab(Tab.EDUCATION)}>
              <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-emerald-200 shadow-lg">
                <i className="fas fa-recycle text-xl"></i>
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-emerald-900 leading-none">WEDUPLAS</h1>
                <p className="text-[10px] font-bold text-emerald-600 tracking-widest uppercase mt-1">Bandung Eco-Platform</p>
              </div>
            </div>
            
            <nav className="hidden lg:flex items-center space-x-1">
              {[
                { id: Tab.EDUCATION, label: 'Edukasi', icon: 'fa-book-open' },
                { id: Tab.DATA, label: 'Statistik', icon: 'fa-chart-pie' },
                { id: Tab.UPCYCLE, label: 'Ide Kreatif', icon: 'fa-lightbulb' },
                { id: Tab.MAPS, label: 'Bank Sampah', icon: 'fa-map-marked-alt' },
                { id: Tab.MINIGAME, label: 'Minigame', icon: 'fa-gamepad' },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === item.id 
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100' 
                      : 'text-slate-500 hover:text-emerald-600 hover:bg-emerald-50/50'
                  }`}
                >
                  <i className={`fas ${item.icon}`}></i>
                  <span>{item.label}</span>
                </button>
              ))}
              
              <div className="h-6 w-px bg-slate-200 mx-4"></div>
              
              <button 
                onClick={() => setActiveTab(Tab.ASSISTANT)}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-full font-bold transition-all shadow-md ${
                  activeTab === Tab.ASSISTANT
                    ? 'bg-emerald-700 text-white'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-emerald-200'
                }`}
              >
                <i className="fas fa-comment-dots"></i>
                <span>Tanya Kang Resik</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-24 md:pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-emerald-600 p-2 rounded-lg text-white">
                  <i className="fas fa-recycle"></i>
                </div>
                <h2 className="text-xl font-bold text-slate-800">WEDUPLAS</h2>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                Inisiatif digital untuk mendukung gerakan "Kang Pisman" di Kota Bandung. 
                Mari kita jadikan Bandung kota yang bersih, sehat, dan bebas sampah plastik.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6">Pranala Luar</h3>
              <ul className="space-y-4 text-sm text-slate-500 font-medium">
                <li><a href="#" className="hover:text-emerald-600">DLH Kota Bandung</a></li>
                <li><a href="#" className="hover:text-emerald-600">Gerakan Kang Pisman</a></li>
                <li><a href="#" className="hover:text-emerald-600">Open Data Bandung</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6">Kontak Darurat Sampah</h3>
              <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <i className="fas fa-phone-alt text-emerald-600"></i>
                <div>
                  <p className="text-xs text-emerald-700 font-bold uppercase tracking-tighter">Call Center DLH</p>
                  <p className="text-emerald-900 font-black">022-7207889</p>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-xs font-medium">
              &copy; {new Date().getFullYear()} Weduplas Bandung Action. 
              Dibuat dengan <i className="fas fa-heart text-red-400 mx-1"></i> untuk masa depan Bandung.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-full flex items-center px-4 py-2 z-50 space-x-1">
        {[
          { id: Tab.EDUCATION, icon: 'fa-book-open', label: 'Edukasi' },
          { id: Tab.DATA, icon: 'fa-chart-pie', label: 'Data' },
          { id: Tab.UPCYCLE, icon: 'fa-lightbulb', label: 'Ide' },
          { id: Tab.MINIGAME, icon: 'fa-gamepad', label: 'Game' },
          { id: Tab.ASSISTANT, icon: 'fa-robot', label: 'AI' },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all ${
              activeTab === item.id ? 'bg-emerald-600 text-white' : 'text-slate-400'
            }`}
          >
            <i className={`fas ${item.icon} text-base`}></i>
            <span className="text-[7px] mt-1 font-bold uppercase">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Layout;
