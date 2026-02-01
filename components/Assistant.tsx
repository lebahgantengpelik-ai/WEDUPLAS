
import React, { useState, useRef, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';
import { Language, LANGUAGES } from '../types';

const Assistant: React.FC = () => {
  const [selectedLang, setSelectedLang] = useState<Language>('id');
  
  const getInitialGreeting = (lang: Language) => {
    switch (lang) {
      case 'en': return "Hello! I am Kang Resik, Weduplas virtual assistant. I'm ready to help Bandung citizens sort plastic waste. How can I help you today?";
      case 'su': return "Sampurasun! Abdi Kang Resik, asisten virtual Weduplas. Siap ngabantos wargi Bandung milah sampah plastik. Aya anu tiasa dibantosan?";
      case 'jv': return "Sugeng siang! Kulo Kang Resik, asisten virtual Weduplas. Siap mbantu warga Bandung milah sampah plastik. Wonten ingkang saget dipun bantu?";
      default: return "Halo! Saya Kang Resik, asisten virtual Weduplas. Siap membantu warga Bandung memilah sampah plastik. Ada yang bisa saya bantu?";
    }
  };

  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: getInitialGreeting(selectedLang) }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const geminiRef = useRef(new GeminiService());

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle language change
  const handleLanguageChange = (lang: Language) => {
    setSelectedLang(lang);
    setMessages([{ role: 'model', text: getInitialGreeting(lang) }]);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await geminiRef.current.getChatResponse(userMsg, selectedLang);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
       setMessages(prev => [...prev, { role: 'model', text: 'Maaf, sistem sedang gangguan.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 h-[calc(100vh-140px)] flex flex-col">
      <div className="bg-white rounded-[40px] shadow-2xl shadow-emerald-900/10 overflow-hidden border border-slate-100 flex flex-col flex-grow">
        {/* Chat Header */}
        <div className="bg-emerald-600 px-8 py-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between border-b border-emerald-500 gap-4">
          <div className="flex items-center space-x-5">
            <div className="relative">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-lg">
                <i className="fas fa-robot text-3xl"></i>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-emerald-600 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Kang Resik AI</h2>
              <div className="flex items-center space-x-2 opacity-80">
                <span className="text-xs font-bold uppercase tracking-widest">Edukator Bandung Juara</span>
              </div>
            </div>
          </div>
          
          {/* Language Selector */}
          <div className="flex bg-emerald-700/50 p-1.5 rounded-2xl border border-white/10">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                onClick={() => handleLanguageChange(lang.id as Language)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedLang === lang.id 
                    ? 'bg-white text-emerald-700 shadow-md' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{lang.flag}</span>
                <span className="hidden sm:inline">{lang.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Body */}
        <div className="flex-grow overflow-y-auto p-8 space-y-6 bg-slate-50/50">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] md:max-w-[75%] p-5 rounded-3xl shadow-sm leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none font-medium'
              }`}>
                <p className="text-sm md:text-base whitespace-pre-wrap">{m.text}</p>
                {m.role === 'model' && (
                  <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Kang Resik</span>
                    <div className="flex space-x-2">
                       <button className="text-slate-300 hover:text-emerald-500 transition-colors"><i className="far fa-thumbs-up"></i></button>
                       <button className="text-slate-300 hover:text-red-500 transition-colors"><i className="far fa-thumbs-down"></i></button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="bg-white p-5 rounded-3xl rounded-tl-none border border-slate-200 shadow-sm flex items-center space-x-2">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-.5s]"></div>
               </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white border-t border-slate-100">
          <div className="flex items-center space-x-4 relative">
            <input 
              type="text" 
              placeholder={
                selectedLang === 'en' ? "Ask about plastic types or bank locations..." :
                selectedLang === 'su' ? "Taroskeun jinis plastik atanapi lokasi bank sampah..." :
                selectedLang === 'jv' ? "Nyuwun pirsa jinis plastik utawi lokasi bank sampah..." :
                "Tanyakan jenis plastik atau lokasi bank sampah..."
              }
              className="flex-grow pl-6 pr-16 py-4 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none font-medium text-slate-700"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className={`absolute right-2 p-3 rounded-xl transition-all ${
                input.trim() && !isLoading 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                  : 'bg-slate-200 text-slate-400'
              }`}
            >
              <i className="fas fa-paper-plane text-lg"></i>
            </button>
          </div>
          <p className="mt-3 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            {selectedLang === 'en' ? "Please use polite English" :
             selectedLang === 'su' ? "Sok mangga nganggo basa Sunda anu sopan" :
             selectedLang === 'jv' ? "Mangga dipun aturaken mawi basa Jawi ingkang santun" :
             "Gunakan Bahasa Indonesia yang sopan"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
