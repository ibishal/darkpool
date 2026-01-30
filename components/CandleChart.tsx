import React, { useMemo } from 'react';
import { ResponsiveContainer, ComposedChart, XAxis, YAxis, Tooltip, Bar, Cell, ReferenceLine, CartesianGrid, Area, Line } from 'recharts';
import { CandleData } from '../types';

export type ChartType = 'candle' | 'bar' | 'line' | 'area';

interface CandleChartProps {
  data: CandleData[];
  isDark?: boolean;
  type?: ChartType;
}

const CustomCandle = (props: any) => {
  const { x, y, width, height, payload } = props;
  const isUp = payload.close > payload.open;
  const color = isUp ? '#10B981' : '#F43F5E'; // Green : Red
  
  const { open, close, high, low } = payload;
  const totalRange = high - low;
  const bodyTop = Math.max(open, close);
  const bodyBottom = Math.min(open, close);
  
  // y in Recharts is the coordinate of the `value` (top of the bar), which is `high` here.
  // height is the pixel height of the bar.
  
  const bodyY = ((high - bodyTop) / totalRange) * height;
  const bodyH = ((bodyTop - bodyBottom) / totalRange) * height;
  const visualBodyH = Math.max(bodyH, 2); 

  return (
    <g>
      <line x1={x + width / 2} y1={y} x2={x + width / 2} y2={y + height} stroke={color} strokeWidth={1.5} opacity={0.8} />
      <rect x={x} y={y + bodyY} width={width} height={visualBodyH} fill={color} rx={2} ry={2} />
    </g>
  );
};

const CustomBar = (props: any) => {
  const { x, y, width, height, payload } = props;
  const isUp = payload.close > payload.open;
  const color = isUp ? '#10B981' : '#F43F5E';
  
  const { open, close, high, low } = payload;
  const totalRange = high - low;
  
  // Calculate relative positions from top (y)
  // Recharts passes y as the top pixel of the bar area
  const openOffset = ((high - open) / totalRange) * height;
  const closeOffset = ((high - close) / totalRange) * height;
  
  const center = x + width / 2;
  const halfWidth = width / 2;

  return (
    <g stroke={color} strokeWidth={1.5}>
       {/* High to Low */}
       <line x1={center} y1={y} x2={center} y2={y + height} />
       {/* Open tick (Left) */}
       <line x1={center} y1={y + openOffset} x2={center - halfWidth} y2={y + openOffset} />
       {/* Close tick (Right) */}
       <line x1={center} y1={y + closeOffset} x2={center + halfWidth} y2={y + closeOffset} />
    </g>
  )
}

const CandleChart: React.FC<CandleChartProps> = ({ data, isDark, type = 'candle' }) => {
  const processedData = useMemo(() => {
    return data.map(d => ({
      ...d,
      range: [d.low, d.high]
    }));
  }, [data]);

  // Dynamic colors based on isDark prop
  const axisColor = isDark ? '#6B7280' : '#9CA3AF'; 
  const gridColor = isDark ? '#1F2937' : '#E5E7EB'; 
  const tooltipBg = isDark ? '#1F2937' : '#FFFFFF';
  const tooltipBorder = isDark ? '#374151' : '#E5E7EB';
  const tooltipText = isDark ? '#F9FAFB' : '#111827';
  
  // Color for Line/Area
  const mainColor = '#10B981';

  return (
    <div className="h-full w-full select-none">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={processedData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={mainColor} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={mainColor} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 3" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'Inter', fontWeight: 500 }} 
            minTickGap={40}
            dy={10}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            orientation="right" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: axisColor, fontSize: 11, fontFamily: 'JetBrains Mono' }}
            tickFormatter={(val) => val.toFixed(0)}
            width={40}
          />
          <Tooltip 
            cursor={{ stroke: axisColor, strokeWidth: 1, strokeDasharray: '4 4' }}
            contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', color: tooltipText }}
            itemStyle={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: tooltipText }}
            formatter={(value: any, name: string) => {
               if (name === 'range') return [null, null];
               return [value, name];
            }}
            labelStyle={{ color: axisColor, marginBottom: '5px', fontFamily: 'Inter', fontWeight: 600 }}
          />
          <ReferenceLine y={2983.185} stroke={tooltipText} strokeDasharray="3 3" strokeOpacity={0.2} label={{ position: 'left',  value: 'Current', fill: tooltipText, fontSize: 10, opacity: 0.5 }} />
          
          {/* Render based on type */}
          {(type === 'candle' || type === 'bar') && (
             <Bar 
               dataKey="range" 
               shape={type === 'candle' ? <CustomCandle /> : <CustomBar />} 
               barSize={type === 'bar' ? 6 : 8}
               isAnimationActive={false}
             />
          )}

          {type === 'line' && (
             <Line type="monotone" dataKey="close" stroke={mainColor} strokeWidth={2} dot={false} isAnimationActive={false} />
          )}

          {type === 'area' && (
             <Area type="monotone" dataKey="close" stroke={mainColor} fillOpacity={1} fill="url(#colorClose)" strokeWidth={2} isAnimationActive={false} />
          )}
          
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CandleChart;