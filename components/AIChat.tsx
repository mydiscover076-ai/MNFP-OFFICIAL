
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, Paperclip, MoreHorizontal } from 'lucide-react';
import { ChatMessage } from '../types';
import { getGeminiStream } from '../services/geminiService';

const AIChat: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Welcome to the MNFP Intelligence Hub. I am your concierge for the ecosystem. How can I facilitate your business journey today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const stream = await getGeminiStream(userMessage, history);
      
      let assistantText = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        assistantText += chunkText;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: assistantText };
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Forgive me, I encountered a brief synchronization error. Please attempt your query again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] animate-in fade-in duration-500 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-6 px-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center shadow-lg shadow-white/5 border border-white/10">
            <Sparkles size={24} className="animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">Intelligence</h2>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Active Core 3.0</span>
            </div>
          </div>
        </div>
        <button className="p-2 text-zinc-600 hover:text-white transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 px-2 mb-4 no-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center ${
              msg.role === 'user' ? 'bg-zinc-800' : 'bg-white text-black'
            }`}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`relative max-w-[85%] px-5 py-4 rounded-[1.5rem] text-sm leading-relaxed shadow-xl border ${
              msg.role === 'user' 
                ? 'bg-zinc-900 border-white/5 rounded-tr-none text-zinc-200' 
                : 'bg-zinc-800/40 backdrop-blur-md border-white/10 rounded-tl-none text-white'
            }`}>
              {msg.text || (isLoading && <Loader2 className="animate-spin" size={16} />)}
              {msg.role === 'model' && msg.text && (
                 <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
                    {["Order Status", "Return Policy", "Product Fit"].map(chip => (
                      <button key={chip} className="whitespace-nowrap px-3 py-1 bg-white/5 rounded-full text-[9px] font-black uppercase border border-white/10 hover:bg-white/10 transition-colors">
                        {chip}
                      </button>
                    ))}
                 </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="relative group px-2">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-2">
           <button type="button" className="text-zinc-600 hover:text-white transition-colors">
              <Paperclip size={18} />
           </button>
        </div>
        <input 
          type="text" 
          placeholder="Ask MNFP Intelligence..." 
          className="w-full bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl py-5 pl-14 pr-16 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all text-sm font-medium shadow-2xl"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
        />
        <button 
          disabled={isLoading || !input.trim()}
          className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-90 transition-all disabled:opacity-50 disabled:scale-100 shadow-lg shadow-white/5"
        >
          {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="ml-0.5" />}
        </button>
      </form>
      <p className="text-center text-[9px] text-zinc-600 font-bold uppercase tracking-widest mt-4">Powered by Gemini Generative Architecture</p>
    </div>
  );
};

export default AIChat;
