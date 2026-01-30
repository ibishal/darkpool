import React, { useState, useEffect } from 'react';
import CandleChart, { ChartType } from './components/CandleChart';
import OrderBook from './components/OrderBook';
import OrderEntry from './components/OrderEntry';
import PositionsTable from './components/PositionsTable';
import TradeHistory from './components/TradeHistory';
import OrderHistory from './components/OrderHistory';
import { MOCK_CANDLES, getCandlesForTimeframe } from './constants';
import { 
  Settings, 
  Bell, 
  Search, 
  LayoutGrid, 
  Folder, 
  FileText, 
  User, 
  Plus, 
  MoreHorizontal,
  ChevronDown,
  Moon,
  Sun,
  BarChart2,
  Activity,
  Layers,
  TrendingUp,
  Crosshair,
  Brush,
  Type,
  Ruler,
  Magnet,
  Lock,
  EyeOff,
  Trash2,
  MousePointer2,
  Scissors,
  GanttChartSquare,
  Smile
} from 'lucide-react';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState<'book' | 'trades'>('book');
  const [activeBottomTab, setActiveBottomTab] = useState<'positions' | 'history'>('positions');
  const [timeFrame, setTimeFrame] = useState('1H');
  const [chartData, setChartData] = useState(MOCK_CANDLES);
  const [chartType, setChartType] = useState<ChartType>('candle');
  const [showChartMenu, setShowChartMenu] = useState(false);
  const [activeTool, setActiveTool] = useState('crosshair');

  // Handle Dark Mode
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Handle Timeframe Change
  useEffect(() => {
    setChartData(getCandlesForTimeframe(timeFrame));
  }, [timeFrame]);

  const tools = [
    { id: 'crosshair', icon: Crosshair, label: 'Crosshair' },
    { id: 'trend', icon: TrendingUp, label: 'Trend Line' },
    { id: 'fib', icon: GanttChartSquare, label: 'Fibonacci' },
    { id: 'brush', icon: Brush, label: 'Brush' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'patterns', icon: Activity, label: 'Patterns' },
    { id: 'prediction', icon: Smile, label: 'Icons' },
    { id: 'measure', icon: Ruler, label: 'Measure' },
    { id: 'separator-1', icon: null }, // Spacer
    { id: 'magnet', icon: Magnet, label: 'Magnet' },
    { id: 'lock', icon: Lock, label: 'Lock All' },
    { id: 'hide', icon: EyeOff, label: 'Hide Drawings' },
    { id: 'remove', icon: Trash2, label: 'Remove All' },
  ];

  return (
    <div className="min-h-screen w-full bg-q-bg p-4 font-sans text-q-text overflow-hidden flex flex-col gap-6 transition-colors duration-300">
      
      {/* Navigation Header */}
      <header className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-q-black rounded-lg flex items-center justify-center text-q-inverse transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tight text-q-text">DarkPool</span>
          </div>

          {/* Central Control Bar */}
          <div className="bg-q-card rounded-2xl p-1.5 shadow-sm flex items-center gap-1 transition-colors">
             <button className="p-2 bg-q-black text-q-inverse rounded-xl shadow-sm"><div className="w-5 h-5"><LayoutGrid size={20} /></div></button>
             <button className="p-2 hover:bg-q-bg text-q-muted rounded-xl transition-colors"><Folder size={20} /></button>
             <button className="p-2 hover:bg-q-bg text-q-muted rounded-xl transition-colors"><FileText size={20} /></button>
             <button className="p-2 hover:bg-q-bg text-q-muted rounded-xl transition-colors"><User size={20} /></button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
           {/* Dark Mode Toggle */}
          <button 
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 bg-q-card rounded-full flex items-center justify-center shadow-sm text-q-text hover:bg-q-bg transition-all"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-q-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search Assets" 
              className="bg-q-card pl-10 pr-4 py-2.5 rounded-2xl shadow-sm text-sm outline-none text-q-text placeholder-q-muted focus:ring-2 focus:ring-q-black/5 w-64 transition-colors"
            />
          </div>
          <button className="w-10 h-10 bg-q-card rounded-full flex items-center justify-center shadow-sm text-q-text hover:bg-q-bg transition-colors">
            <Bell size={20} />
          </button>
          <div className="flex items-center gap-3 pl-2">
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-200 to-gray-400 border-2 border-q-card shadow-sm overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
             </div>
             <div className="hidden md:block leading-tight">
               <div className="font-bold text-sm text-q-text">Vitalik B.</div>
               <div className="text-xs text-q-muted">Pro Trader</div>
             </div>
             <ChevronDown size={16} className="text-q-muted" />
          </div>
        </div>
      </header>

      {/* Main Dashboard Grid */}
      <main className="flex-1 grid grid-cols-12 gap-6 min-h-0">
        
        {/* Left Column: Chart & Overview (Hero Section) */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 min-h-0">
           
           {/* Chart Card */}
           <div className="bg-q-card rounded-4xl shadow-soft flex-1 flex flex-col min-h-[400px] transition-colors overflow-hidden">
              {/* Chart Header */}
              <div className="flex items-center justify-between p-6 pb-2">
                 <div>
                    <div className="flex items-center gap-2 mb-1">
                       <h2 className="text-3xl font-bold tracking-tight text-q-text">Ethereum</h2>
                       <span className="text-xs font-mono text-q-muted bg-q-bg px-2 py-1 rounded-lg">ETH-USD</span>
                    </div>
                    <div className="flex items-baseline gap-4">
                        <span className="text-5xl font-bold text-q-text tracking-tighter transition-colors">$2,983.18</span>
                        <span className="text-sm font-medium text-q-green bg-q-green/10 px-2 py-1 rounded-full">+1.28%</span>
                    </div>
                 </div>

                 <div className="flex items-center gap-3">
                    {/* Timeframes */}
                    <div className="bg-q-bg rounded-xl p-1 flex font-medium text-sm transition-colors">
                       {['1H', '1D', '1W', '1M', '1Y'].map((tf) => (
                         <button 
                            key={tf} 
                            onClick={() => setTimeFrame(tf)}
                            className={`px-3 py-1.5 rounded-lg transition-all ${timeFrame === tf ? 'bg-q-card shadow-sm text-q-black' : 'text-q-muted hover:text-q-text'}`}
                         >
                           {tf}
                         </button>
                       ))}
                    </div>

                    {/* Chart Type Selector */}
                    <div className="relative z-20">
                      <button 
                         onClick={() => setShowChartMenu(!showChartMenu)}
                         className="w-10 h-10 rounded-xl border border-q-border flex items-center justify-center hover:bg-q-bg text-q-muted hover:text-q-text transition-colors"
                      >
                         {chartType === 'candle' && <BarChart2 size={20} className="rotate-90" />}
                         {chartType === 'bar' && <BarChart2 size={20} />}
                         {chartType === 'line' && <Activity size={20} />}
                         {chartType === 'area' && <Layers size={20} />}
                      </button>
                      
                      {showChartMenu && (
                        <div className="absolute top-12 right-0 bg-q-card border border-q-border shadow-lg rounded-xl p-2 flex flex-col gap-1 w-32">
                           <button onClick={() => { setChartType('candle'); setShowChartMenu(false); }} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${chartType === 'candle' ? 'bg-q-bg text-q-text' : 'text-q-muted hover:text-q-text hover:bg-q-bg'}`}>
                              <BarChart2 size={16} className="rotate-90" /> Candles
                           </button>
                           <button onClick={() => { setChartType('bar'); setShowChartMenu(false); }} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${chartType === 'bar' ? 'bg-q-bg text-q-text' : 'text-q-muted hover:text-q-text hover:bg-q-bg'}`}>
                              <BarChart2 size={16} /> Bars
                           </button>
                           <button onClick={() => { setChartType('line'); setShowChartMenu(false); }} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${chartType === 'line' ? 'bg-q-bg text-q-text' : 'text-q-muted hover:text-q-text hover:bg-q-bg'}`}>
                              <Activity size={16} /> Line
                           </button>
                           <button onClick={() => { setChartType('area'); setShowChartMenu(false); }} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${chartType === 'area' ? 'bg-q-bg text-q-text' : 'text-q-muted hover:text-q-text hover:bg-q-bg'}`}>
                              <Layers size={16} /> Area
                           </button>
                        </div>
                      )}
                    </div>

                    <button className="bg-q-black text-q-inverse px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 shadow-sm hover:opacity-90 transition-opacity">
                       <Plus size={16} /> Add Alert
                    </button>
                 </div>
              </div>

              {/* Chart Body with Sidebar */}
              <div className="flex-1 w-full min-h-0 relative flex flex-row">
                  {/* Left Drawing Toolbar */}
                  <div className="w-12 border-r border-q-border flex flex-col items-center py-2 gap-1 overflow-y-auto no-scrollbar z-10 bg-q-card">
                      {tools.map((tool, index) => {
                          if (tool.id.startsWith('separator')) {
                             return <div key={index} className="w-6 h-[1px] bg-q-border my-1 flex-shrink-0" />;
                          }
                          const Icon = tool.icon!;
                          const isActive = activeTool === tool.id;
                          return (
                             <button
                               key={tool.id}
                               onClick={() => setActiveTool(tool.id)}
                               className={`p-2 rounded-lg transition-all group relative ${isActive ? 'text-q-black bg-q-bg' : 'text-q-muted hover:text-q-text hover:bg-q-bg'}`}
                               title={tool.label}
                             >
                                <Icon size={20} strokeWidth={2} />
                             </button>
                          );
                      })}
                  </div>

                  {/* Chart Area */}
                  <div className="flex-1 relative w-full h-full p-4 pt-0">
                      <CandleChart data={chartData} isDark={isDark} type={chartType} />
                  </div>
              </div>
           </div>

           {/* Bottom Section: Positions & Stats */}
           <div className="h-64 grid grid-cols-2 gap-6">
              <div className="bg-q-card rounded-4xl p-6 shadow-soft overflow-hidden flex flex-col transition-colors">
                 <div className="flex items-center gap-6 mb-4 border-b border-q-border pb-2">
                    <button 
                      onClick={() => setActiveBottomTab('positions')}
                      className={`font-bold text-sm uppercase tracking-wider pb-2 relative transition-colors ${activeBottomTab === 'positions' ? 'text-q-black' : 'text-q-muted hover:text-q-text'}`}
                    >
                      Positions
                      {activeBottomTab === 'positions' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-q-black rounded-full" />}
                    </button>
                    <button 
                      onClick={() => setActiveBottomTab('history')}
                      className={`font-bold text-sm uppercase tracking-wider pb-2 relative transition-colors ${activeBottomTab === 'history' ? 'text-q-black' : 'text-q-muted hover:text-q-text'}`}
                    >
                      History
                      {activeBottomTab === 'history' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-q-black rounded-full" />}
                    </button>
                    <div className="flex-1" />
                    <MoreHorizontal size={20} className="text-q-muted" />
                 </div>
                 <div className="flex-1 -mx-4 overflow-y-auto">
                    {activeBottomTab === 'positions' ? <PositionsTable /> : <OrderHistory />}
                 </div>
              </div>
              <div className="bg-q-card rounded-4xl p-6 shadow-soft flex flex-col transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-sm uppercase tracking-wider text-q-muted">Income Stats</h3>
                    <div className="text-2xl font-bold text-q-text">$234,774.55</div>
                 </div>
                 <div className="flex-1 flex items-end justify-between gap-1 px-2">
                    {/* Fake Bar Chart for aesthetic match */}
                    {[40, 60, 45, 70, 30, 50, 65, 80, 55, 45, 60, 75, 50, 65, 100, 70, 50, 60].map((h, i) => (
                      <div key={i} className={`w-full rounded-t-md transition-all hover:opacity-80 ${i === 14 ? 'bg-q-black' : 'bg-q-border'}`} style={{ height: `${h}%` }}></div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Order Entry & Book */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 min-h-0">
           
           {/* Order Entry Card */}
           <div className="bg-q-card rounded-4xl p-6 shadow-soft transition-colors">
              <OrderEntry />
           </div>

           {/* Order Book / Trades Tabbed Card */}
           <div className="bg-q-card rounded-4xl p-6 shadow-soft flex-1 flex flex-col min-h-0 overflow-hidden transition-colors">
               <div className="flex items-center gap-6 mb-4 border-b border-q-border pb-4">
                   <button 
                     onClick={() => setActiveTab('book')}
                     className={`font-bold text-lg transition-colors relative ${activeTab === 'book' ? 'text-q-black' : 'text-q-muted hover:text-q-text'}`}
                   >
                     Order Book
                     {activeTab === 'book' && <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-q-black rounded-full"></div>}
                   </button>
                   <button 
                     onClick={() => setActiveTab('trades')}
                     className={`font-bold text-lg transition-colors relative ${activeTab === 'trades' ? 'text-q-black' : 'text-q-muted hover:text-q-text'}`}
                   >
                     Recent Trades
                     {activeTab === 'trades' && <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-q-black rounded-full"></div>}
                   </button>
               </div>
               <div className="flex-1 overflow-hidden">
                   {activeTab === 'book' ? <OrderBook /> : <TradeHistory />}
               </div>
           </div>

        </div>

      </main>
    </div>
  );
}

export default App;