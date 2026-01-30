import React from 'react';
import { MOCK_ASKS, MOCK_BIDS } from '../constants';
import { EyeOff } from 'lucide-react';

const OrderRow = ({ order, type, maxTotal }: { order: any, type: 'buy' | 'sell', maxTotal: number }) => {
  const isBuy = type === 'buy';
  const textColor = isBuy ? 'text-q-green' : 'text-q-red';
  const depthWidth = `${(order.total / maxTotal) * 100}%`;

  return (
    <div className="relative grid grid-cols-3 gap-4 py-2 px-1 text-xs font-mono font-medium hover:bg-gray-50 rounded-lg group cursor-pointer">
      {/* Depth Bar */}
      <div 
        className={`absolute top-1 bottom-1 right-0 opacity-10 rounded-l-md ${isBuy ? 'bg-green-500' : 'bg-red-500'}`} 
        style={{ width: depthWidth }}
      />
      
      <span className={`${textColor} pl-1`}>
        {order.price.toFixed(2)}
      </span>
      <span className="text-right text-q-text">
        {order.size.toFixed(3)}
      </span>
      <span className="text-right text-q-muted relative z-10 flex items-center justify-end gap-1">
        {order.total.toFixed(2)}
        {order.isDark && <EyeOff size={10} className="text-gray-400" />}
      </span>
    </div>
  );
};

const OrderBook: React.FC = () => {
  const maxTotal = Math.max(
    MOCK_BIDS[MOCK_BIDS.length - 1].total,
    MOCK_ASKS[0].total
  );

  return (
    <div className="flex flex-col h-full">
      <div className="grid grid-cols-3 gap-4 px-2 pb-2 text-[10px] font-bold text-q-muted uppercase tracking-wider border-b border-q-border mb-2">
        <span>Price</span>
        <span className="text-right">Size</span>
        <span className="text-right">Total</span>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-0.5">
        {/* Asks (Sell) */}
        <div className="flex flex-col-reverse">
            {MOCK_ASKS.slice(0, 8).map((order, i) => (
            <OrderRow key={`ask-${i}`} order={order} type="sell" maxTotal={maxTotal} />
            ))}
        </div>
        
        {/* Spread Divider */}
        <div className="py-3 my-2 border-y border-dashed border-q-border flex items-center justify-center bg-gray-50/50 rounded-lg">
            <span className="text-q-black font-bold font-mono text-sm">2,983.18</span>
            <span className="text-xs text-q-muted ml-2">Spread 0.1</span>
        </div>

        {/* Bids (Buy) */}
        <div>
            {MOCK_BIDS.slice(0, 8).map((order, i) => (
            <OrderRow key={`bid-${i}`} order={order} type="buy" maxTotal={maxTotal} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default OrderBook;