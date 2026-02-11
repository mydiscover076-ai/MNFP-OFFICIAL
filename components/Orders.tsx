
import React from 'react';
import { Truck, Package, ChevronRight, Clock, MapPin } from 'lucide-react';
import { Order } from '../types';

const Orders: React.FC = () => {
  const orders: Order[] = [
    { id: "MNFP-88219", status: "In Transit", date: "Oct 24, 2026", total: 420.00 },
    { id: "MNFP-87501", status: "Processing", date: "Oct 22, 2026", total: 89.00 },
    { id: "MNFP-85022", status: "Delivered", date: "Oct 15, 2026", total: 1250.00 },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-500">
      <div className="space-y-1">
        <h2 className="text-3xl font-black italic tracking-tighter uppercase">Order History</h2>
        <p className="text-zinc-500 text-xs font-medium">Track your shipments within the MNFP network.</p>
      </div>

      <div className="bg-zinc-900/40 rounded-[2.5rem] p-6 border border-white/5 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center">
            <Truck size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-black text-sm uppercase italic">Current Shipment</h3>
            <p className="text-[10px] text-zinc-500 font-bold uppercase">Estimated Arrival: Today, 4:00 PM</p>
          </div>
          <div className="bg-zinc-800 px-3 py-1 rounded-full text-[9px] font-black uppercase text-zinc-400 border border-white/5">Track</div>
        </div>

        <div className="relative pl-6 space-y-6">
            <div className="absolute left-1.5 top-0 bottom-0 w-px bg-zinc-800"></div>
            
            <div className="relative">
                <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-white border-4 border-black ring-1 ring-white/20"></div>
                <p className="text-xs font-black uppercase">Out for Delivery</p>
                <p className="text-[10px] text-zinc-500 font-medium">Central Distribution Center - Yangon</p>
            </div>
            
            <div className="relative">
                <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-zinc-800 border-4 border-black"></div>
                <p className="text-xs font-black uppercase text-zinc-600">Arrived at Sort Facility</p>
                <p className="text-[10px] text-zinc-700 font-medium">Port Hub Alpha</p>
            </div>
        </div>
      </div>

      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="group bg-zinc-900/40 hover:bg-zinc-900/60 p-5 rounded-[2rem] border border-white/5 flex items-center justify-between transition-all cursor-pointer">
            <div className="flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border border-white/5 transition-colors ${
                order.status === 'In Transit' ? 'bg-blue-500/10 text-blue-500' : 
                order.status === 'Processing' ? 'bg-amber-500/10 text-amber-500' : 
                'bg-green-500/10 text-green-500'
              }`}>
                {order.status === 'Delivered' ? <Package size={24} /> : <Clock size={24} />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-black text-sm text-zinc-200 uppercase italic">#{order.id}</p>
                  <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter ${
                    order.status === 'In Transit' ? 'bg-blue-500/20 text-blue-500' : 
                    order.status === 'Processing' ? 'bg-amber-500/20 text-amber-500' : 
                    'bg-green-500/20 text-green-500'
                  }`}>{order.status}</span>
                </div>
                <p className="text-[10px] text-zinc-500 font-medium">{order.date} • ${order.total.toFixed(2)}</p>
              </div>
            </div>
            <ChevronRight className="text-zinc-700 group-hover:text-white transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
