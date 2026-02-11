
import React, { useState } from 'react';
import { 
  User, Lock, Send, Package, Play, 
  Settings, Bell, Search, Heart, 
  MessageCircle, Share2, Home, ShoppingBag,
  CreditCard, Truck, ChevronRight, Star, X
} from 'lucide-react';
import { ViewType, TabType } from './types';
import Feed from './components/Feed';
import Shop from './components/Shop';
import Orders from './components/Orders';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>(ViewType.LOGIN);
  const [activeTab, setActiveTab] = useState<TabType>(TabType.FEED);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pin, setPin] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) setView(ViewType.PIN);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length === 6) setView(ViewType.MAIN);
  };

  if (view === ViewType.LOGIN) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 animate-in fade-in duration-700">
        <div className="w-full max-w-md space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-7xl font-black italic tracking-tighter bg-gradient-to-b from-white via-gray-300 to-zinc-800 bg-clip-text text-transparent">MNFP</h1>
            <p className="text-zinc-500 font-bold tracking-[0.3em] uppercase text-xs">Business Ecosystem</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-white transition-colors" size={20} />
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-5 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-white/20 focus:border-white/20 transition-all placeholder:text-zinc-700"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-white transition-colors" size={20} />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-5 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-white/20 focus:border-white/20 transition-all placeholder:text-zinc-700"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <button className="w-full bg-white text-black font-black py-5 rounded-2xl hover:bg-gray-200 transition-all active:scale-95 shadow-xl shadow-white/5 uppercase tracking-widest text-sm">
              Enter Ecosystem
            </button>
            
            <div className="flex justify-between items-center px-2">
              <button type="button" className="text-xs text-zinc-500 hover:text-white transition-colors">Forgot Password?</button>
              <button type="button" className="text-xs text-zinc-500 hover:text-white transition-colors font-bold">Create Account</button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  if (view === ViewType.PIN) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 animate-in slide-in-from-right duration-500">
        <div className="w-full max-w-xs text-center space-y-10">
          <div className="space-y-3">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
              <Lock className="text-white" size={24} />
            </div>
            <h2 className="text-3xl font-black tracking-tight">Security Code</h2>
            <p className="text-zinc-500 text-sm font-medium">Please enter your 6-digit access PIN</p>
          </div>
          
          <div className="relative">
            <input 
              type="password" 
              maxLength={6}
              className="w-full bg-transparent border-b-2 border-zinc-800 text-center text-5xl tracking-[0.6em] focus:outline-none focus:border-white py-6 transition-all font-mono"
              value={pin}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                setPin(val);
                if (val.length === 6) {
                  // Small delay to feel the impact
                  setTimeout(() => setView(ViewType.MAIN), 300);
                }
              }}
              autoFocus
            />
          </div>
          
          <div className="grid grid-cols-3 gap-6 pt-4">
             {[1,2,3,4,5,6,7,8,9,0].map(n => (
               <button 
                key={n} 
                onClick={() => setPin(prev => (prev.length < 6 ? prev + n : prev))}
                className="w-full aspect-square rounded-full bg-zinc-900/50 hover:bg-white/10 transition-colors text-xl font-bold flex items-center justify-center border border-white/5 active:scale-90"
               >
                 {n}
               </button>
             ))}
             <button 
              onClick={() => setPin(prev => prev.slice(0, -1))}
              className="col-span-2 aspect-[2/1] rounded-full bg-zinc-900/50 hover:bg-white/10 transition-colors text-xs font-bold flex items-center justify-center border border-white/5 active:scale-95"
             >
               CLEAR
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-24 font-sans max-w-screen-xl mx-auto border-x border-white/5">
      {/* Header */}
      <header className="sticky top-0 bg-black/90 backdrop-blur-2xl z-[100] p-5 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center gap-3">
           <h1 className="text-3xl font-black italic tracking-tighter">MNFP</h1>
           <div className="px-2 py-0.5 rounded-full bg-zinc-900 border border-white/10 text-[10px] font-bold text-zinc-400">v3.0.1</div>
        </div>
        <div className="flex gap-5">
          <button className="text-zinc-500 hover:text-white transition-colors relative">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-white text-black text-[9px] font-black rounded-full flex items-center justify-center border-2 border-black">2</span>
          </button>
          <button className="text-zinc-500 hover:text-white transition-colors">
            <Settings size={22} />
          </button>
          <button className="w-8 h-8 rounded-full bg-white/10 border border-white/10 overflow-hidden">
            <img src="https://picsum.photos/100/100" alt="Avatar" className="w-full h-full object-cover" />
          </button>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-4 min-h-[calc(100vh-160px)]">
        {activeTab === TabType.FEED && <Feed />}
        {activeTab === TabType.SHOP && <Shop />}
        {activeTab === TabType.ORDERS && <Orders />}
        {activeTab === TabType.CHAT && <AIChat />}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-xl mx-auto bg-black/95 backdrop-blur-3xl border-t border-white/10 flex justify-around items-center p-5 z-[100] rounded-t-3xl shadow-2xl shadow-white/5">
        <button 
          onClick={() => setActiveTab(TabType.FEED)} 
          className={`group flex flex-col items-center gap-1 transition-all ${activeTab === TabType.FEED ? 'text-white' : 'text-zinc-600'}`}
        >
          <div className={`p-2 rounded-xl transition-all ${activeTab === TabType.FEED ? 'bg-white/10 scale-110' : 'group-hover:bg-white/5'}`}>
            <Home size={24} />
          </div>
          <span className="text-[10px] font-bold tracking-widest uppercase">Feed</span>
        </button>
        
        <button 
          onClick={() => setActiveTab(TabType.SHOP)} 
          className={`group flex flex-col items-center gap-1 transition-all ${activeTab === TabType.SHOP ? 'text-white' : 'text-zinc-600'}`}
        >
          <div className={`p-2 rounded-xl transition-all ${activeTab === TabType.SHOP ? 'bg-white/10 scale-110' : 'group-hover:bg-white/5'}`}>
            <ShoppingBag size={24} />
          </div>
          <span className="text-[10px] font-bold tracking-widest uppercase">Shop</span>
        </button>
        
        <button 
          onClick={() => setActiveTab(TabType.CHAT)} 
          className={`group flex flex-col items-center gap-1 transition-all ${activeTab === TabType.CHAT ? 'text-white' : 'text-zinc-600'}`}
        >
          <div className={`p-2 rounded-xl transition-all ${activeTab === TabType.CHAT ? 'bg-white/10 scale-110' : 'group-hover:bg-white/5'}`}>
            <MessageCircle size={24} />
          </div>
          <span className="text-[10px] font-bold tracking-widest uppercase">Assistant</span>
        </button>
        
        <button 
          onClick={() => setActiveTab(TabType.ORDERS)} 
          className={`group flex flex-col items-center gap-1 transition-all ${activeTab === TabType.ORDERS ? 'text-white' : 'text-zinc-600'}`}
        >
          <div className={`p-2 rounded-xl transition-all ${activeTab === TabType.ORDERS ? 'bg-white/10 scale-110' : 'group-hover:bg-white/5'}`}>
            <Package size={24} />
          </div>
          <span className="text-[10px] font-bold tracking-widest uppercase">Track</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
