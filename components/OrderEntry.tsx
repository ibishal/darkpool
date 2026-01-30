import React, { useState } from 'react';
import { Lock, Zap, RefreshCw } from 'lucide-react';

const OrderEntry: React.FC = () => {
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState('Limit');
  const [size, setSize] = useState('1.5');
  const [isDarkPool, setIsDarkPool] = useState(false);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-lg text-q-text">Trade</h2>
          <div className="flex items-center gap-2 text-xs font-medium text-q-muted bg-q-bg px-2 py-1 rounded-lg">
             <span className="w-2 h-2 rounded-full bg-q-green"></span>
             Market Open
          </div>
      </div>

      {/* Buy/Sell Switch */}
      <div className="grid grid-cols-2 gap-2 bg-q-bg p-1 rounded-2xl mb-6">
         <button 
           onClick={() => setSide('buy')}
           className={`py-2.5 rounded-xl font-bold text-sm transition-all ${side === 'buy' ? 'bg-q-card shadow-sm text-q-text' : 'text-q-muted hover:text-q-text'}`}
         >
           Buy
         </button>
         <button 
           onClick={() => setSide('sell')}
           className={`py-2.5 rounded-xl font-bold text-sm transition-all ${side === 'sell' ? 'bg-q-card shadow-sm text-q-text' : 'text-q-muted hover:text-q-text'}`}
         >
           Sell
         </button>
      </div>

      {/* Inputs */}
      <div className="space-y-4 mb-6">
        {/* Order Type */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
           {['Limit', 'Market', 'Stop', 'Trailing'].map(type => (
              <button 
                key={type}
                onClick={() => setOrderType(type)}
                className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap font-medium border transition-all ${orderType === type ? 'border-q-black bg-q-black text-q-inverse' : 'border-q-border text-q-text hover:border-q-muted'}`}
              >
                {type}
              </button>
           ))}
        </div>

        <div>
            <label className="text-xs font-bold text-q-muted uppercase tracking-wider ml-1 mb-1.5 block">Price (USD)</label>
            <div className="relative">
                <input 
                  type="text" 
                  defaultValue="2,983.18"
                  className="w-full bg-q-input border-none rounded-2xl py-3 px-4 font-mono font-medium text-q-text outline-none focus:ring-2 focus:ring-q-black/10 transition-all"
                />
            </div>
        </div>

        <div>
            <label className="text-xs font-bold text-q-muted uppercase tracking-wider ml-1 mb-1.5 block">Amount (ETH)</label>
            <div className="relative group">
                <input 
                  type="text" 
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full bg-q-input border-none rounded-2xl py-3 px-4 font-mono font-medium text-q-text outline-none focus:ring-2 focus:ring-q-black/10 transition-all"
                />
                <div className="absolute right-2 top-1.5 bottom-1.5 flex items-center gap-1">
                   <button className="h-full px-2 text-xs font-bold text-q-muted hover:text-q-black bg-q-card rounded-lg shadow-sm">MAX</button>
                </div>
            </div>
        </div>

        {/* Range Slider */}
        <div className="px-1 py-2">
           <input type="range" className="w-full h-1.5 bg-q-border rounded-lg appearance-none cursor-pointer accent-q-black" />
           <div className="flex justify-between mt-2 text-[10px] font-bold text-q-muted">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
           </div>
        </div>
      </div>

      {/* Dark Pool Toggle */}
      <div 
        onClick={() => setIsDarkPool(!isDarkPool)}
        className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all border ${isDarkPool ? 'bg-q-black border-q-black text-q-inverse' : 'bg-q-card border-q-border hover:border-q-muted'}`}
      >
         <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${isDarkPool ? 'bg-q-inverse/10 text-q-green' : 'bg-q-bg text-q-text'}`}>
               <Lock size={18} />
            </div>
            <div className="flex flex-col">
               <span className="font-bold text-sm">Dark Pool</span>
               <span className={`text-xs ${isDarkPool ? 'text-q-inverse/60' : 'text-q-muted'}`}>Hidden execution</span>
            </div>
         </div>
         <div className={`w-10 h-6 rounded-full p-1 transition-colors ${isDarkPool ? 'bg-q-green' : 'bg-q-border'}`}>
            <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${isDarkPool ? 'translate-x-4' : ''}`}></div>
         </div>
      </div>

      {/* Submit Button */}
      <button className={`mt-6 w-full py-4 rounded-2xl font-bold text-white shadow-lg shadow-q-black/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${side === 'buy' ? 'bg-q-black' : 'bg-q-red'}`}>
         {side === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
         <Zap size={18} fill="currentColor" />
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-q-muted font-medium">
         <RefreshCw size={12} />
         Updated 14ms ago
      </div>
    </div>
  );
};

export default OrderEntry;