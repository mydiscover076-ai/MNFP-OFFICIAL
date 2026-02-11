
import React from 'react';
import { Heart, MessageCircle, Share2, Play, Bookmark } from 'lucide-react';

const Feed: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "Sustainable Fashion 2026",
      desc: "Introducing the new eco-conscious line from MNFP Originals.",
      likes: "2.4k",
      comments: "142",
      image: "https://picsum.photos/seed/fashion/800/1200",
      isLive: true
    },
    {
      id: 2,
      title: "Tech-Forward Logistics",
      desc: "How we're utilizing AI to slash delivery times by 40%.",
      likes: "1.2k",
      comments: "89",
      image: "https://picsum.photos/seed/tech/800/1200",
      isLive: false
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-black uppercase tracking-widest italic">Live Discoveries</h2>
        <div className="flex gap-2">
            <span className="bg-red-600 text-[10px] px-2 py-0.5 rounded font-black animate-pulse">LIVE NOW</span>
        </div>
      </div>

      {posts.map(post => (
        <div key={post.id} className="relative aspect-[9/14] md:aspect-[9/12] bg-zinc-900 rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/5 transition-transform hover:scale-[1.01]">
          <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:brightness-90 transition-all duration-700" />
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90"></div>

          {/* Action Sidebar */}
          <div className="absolute right-6 bottom-32 flex flex-col gap-8 items-center z-20">
            <button className="group/btn flex flex-col items-center gap-1">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-full group-hover/btn:bg-red-500/20 group-active/btn:scale-90 transition-all">
                <Heart size={28} className="text-white group-hover/btn:fill-red-500 group-hover/btn:text-red-500" />
              </div>
              <span className="text-[10px] font-black">{post.likes}</span>
            </button>
            <button className="group/btn flex flex-col items-center gap-1">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-full group-hover/btn:bg-blue-500/20 group-active/btn:scale-90 transition-all">
                <MessageCircle size={28} className="text-white" />
              </div>
              <span className="text-[10px] font-black">{post.comments}</span>
            </button>
            <button className="group/btn flex flex-col items-center gap-1">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-full group-hover/btn:bg-green-500/20 group-active/btn:scale-90 transition-all">
                <Share2 size={28} className="text-white" />
              </div>
              <span className="text-[10px] font-black">Share</span>
            </button>
            <button className="group/btn flex flex-col items-center gap-1">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-full group-hover/btn:bg-zinc-500/20 group-active/btn:scale-90 transition-all">
                <Bookmark size={28} className="text-white" />
              </div>
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-white/20 p-0.5 overflow-hidden">
                <img src={`https://picsum.photos/seed/${post.id}/100`} className="w-full h-full rounded-full object-cover" />
              </div>
              <div>
                <p className="font-black text-sm tracking-tight">MNFP Global Ecosystem</p>
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Premium Partner</p>
              </div>
            </div>

            <div className="space-y-2 max-w-[80%]">
              <h3 className="text-2xl font-black italic tracking-tighter leading-none">{post.title}</h3>
              <p className="text-sm text-zinc-300 font-medium leading-relaxed">{post.desc}</p>
            </div>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30">
              <Play size={40} className="text-white fill-white ml-2" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;
