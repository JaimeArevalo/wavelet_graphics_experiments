import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DataPoint {
  name: string;
  precision: number;
  x: number;
  realParams: number;
  category: string;
  color: string;
  size: number;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: DataPoint;
  }>;
}

interface DotProps {
  cx?: number;
  cy?: number;
  payload: DataPoint;
}

const SeparatedScatterPlot = () => {
  // Data with artificially separated X coordinates for better visualization
  const data = [
    // Group 1: Ultra Light (X: 5-15)
    { name: 'FFT', precision: 76.92, x: 10, realParams: 1.1, category: 'Ultra Light', color: '#EF4444', size: 12 },
    
    // Group 2: Light Daubechies Only (X: 40-80)
    { name: 'db1 Only', precision: 96.06, x: 45, realParams: 42.4, category: 'Light Daubechies', color: '#F59E0B', size: 10 },
    { name: 'db2 Only', precision: 96.10, x: 52, realParams: 43.3, category: 'Light Daubechies', color: '#F59E0B', size: 10 },
    { name: 'db3 Only', precision: 96.42, x: 59, realParams: 44.0, category: 'Light Daubechies', color: '#F59E0B', size: 10 },
    { name: 'db4 Only', precision: 96.40, x: 66, realParams: 44.9, category: 'Light Daubechies', color: '#F59E0B', size: 10 },
    { name: 'db5 Only', precision: 95.47, x: 73, realParams: 45.4, category: 'Light Daubechies', color: '#F59E0B', size: 10 },
    
    // Group 3: Light Symlets (X: 90-150)
    { name: 'sym2', precision: 96.06, x: 95, realParams: 43.3, category: 'Light Symlets', color: '#F97316', size: 10 },
    { name: 'sym6', precision: 96.23, x: 105, realParams: 46.3, category: 'Light Symlets', color: '#F97316', size: 10 },
    { name: 'sym10', precision: 96.34, x: 115, realParams: 49.4, category: 'Light Symlets', color: '#F97316', size: 10 },
    { name: 'sym14', precision: 96.14, x: 125, realParams: 52.5, category: 'Light Symlets', color: '#F97316', size: 10 },
    { name: 'sym18', precision: 96.22, x: 135, realParams: 55.6, category: 'Light Symlets', color: '#F97316', size: 10 },
    
    // Group 4: Medium (X: 170-200)
    { name: 'D. Meyer', precision: 96.05, x: 175, realParams: 65.5, category: 'Medium', color: '#8B5CF6', size: 11 },
    { name: 'Shannon', precision: 88.96, x: 185, realParams: 140.7, category: 'Medium', color: '#8B5CF6', size: 11 },
    
    // Group 5: Balanced/Complete (X: 220-280)
    { name: 'Spectrogram', precision: 99.25, x: 225, realParams: 161.9, category: 'Balanced', color: '#3B82F6', size: 14 },
    { name: 'db1 Combined', precision: 98.04, x: 235, realParams: 161.8, category: 'Complete', color: '#6366F1', size: 13 },
    { name: 'db2 Combined', precision: 97.74, x: 245, realParams: 163.6, category: 'Complete', color: '#6366F1', size: 13 },
    { name: 'db3 Combined', precision: 98.60, x: 255, realParams: 165.1, category: 'Complete', color: '#6366F1', size: 13 },
    { name: 'db4 Combined', precision: 97.72, x: 265, realParams: 166.9, category: 'Complete', color: '#6366F1', size: 13 },
    { name: 'db5 Combined', precision: 98.21, x: 275, realParams: 167.9, category: 'Complete', color: '#6366F1', size: 13 },
    
    // Group 6: Optimal (X: 300)
    { name: 'F-BSpline', precision: 99.43, x: 300, realParams: 239.0, category: 'Optimal', color: '#10B981', size: 15 },
    
    // Group 7: Ultra Complex (X: 400-450)
    { name: 'Morlet', precision: 95.25, x: 410, realParams: 992.6, category: 'Ultra Complex', color: '#DC2626', size: 12 },
    { name: 'Mexican Hat', precision: 91.35, x: 430, realParams: 1025.4, category: 'Ultra Complex', color: '#DC2626', size: 12 }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 border-2 border-gray-300 rounded-lg shadow-xl">
          <p className="font-bold text-xl text-gray-800 mb-2">{data.name}</p>
          <p className="text-base text-gray-600 mb-2 font-medium">Category: {data.category}</p>
          <div className="border-t-2 pt-3 mt-2">
            <p className="text-lg font-bold">
              <span className="text-green-600">Precision:</span> {data.precision}%
            </p>
            <p className="text-lg font-bold">
              <span className="text-blue-600">Parameters:</span> {data.realParams}K
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (!cx || !cy) return null;
    
    return (
      <g>
        <circle 
          cx={cx + 3} 
          cy={cy + 3} 
          r={payload.size + 2} 
          fill="rgba(0,0,0,0.15)" 
        />
        <circle 
          cx={cx} 
          cy={cy} 
          r={payload.size} 
          fill={payload.color}
          stroke="white"
          strokeWidth={4}
          className="hover:opacity-80 transition-all cursor-pointer"
        />
        <circle 
          cx={cx} 
          cy={cy} 
          r={payload.size / 2.5} 
          fill="white"
          opacity={0.8}
        />
        <circle 
          cx={cx} 
          cy={cy} 
          r={2} 
          fill={payload.color}
        />
      </g>
    );
  };

  // Custom labels for X axis
  const xAxisTicks = [
    { value: 10, label: '1K\n(Ultra Light)' },
    { value: 59, label: '40-45K\n(Daubechies)' },
    { value: 115, label: '43-56K\n(Symlets)' },
    { value: 180, label: '65-141K\n(Medium)' },
    { value: 250, label: '162-168K\n(Combined)' },
    { value: 300, label: '239K\n(Optimal)' },
    { value: 420, label: '993-1025K\n(Ultra Complex)' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Computational Efficiency Analysis
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Precision vs Model Complexity - Completely Separated Points
          </p>
          <p className="text-lg text-gray-500">
            Radar Signal Classification using Wavelet Transforms
          </p>
        </div>

        {/* Enhanced legend */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8 p-6 bg-gray-50 rounded-xl">
          <div className="flex flex-col items-center space-y-2 p-3 bg-white rounded-lg">
            <div className="w-6 h-6 rounded-full bg-red-500"></div>
            <span className="text-xs font-bold text-center">Ultra Light<br/>(1K)</span>
          </div>
          <div className="flex flex-col items-center space-y-2 p-3 bg-white rounded-lg">
            <div className="w-6 h-6 rounded-full bg-orange-500"></div>
            <span className="text-xs font-bold text-center">Daubechies<br/>(40-45K)</span>
          </div>
          <div className="flex flex-col items-center space-y-2 p-3 bg-white rounded-lg">
            <div className="w-6 h-6 rounded-full bg-orange-600"></div>
            <span className="text-xs font-bold text-center">Symlets<br/>(43-56K)</span>
          </div>
          <div className="flex flex-col items-center space-y-2 p-3 bg-white rounded-lg">
            <div className="w-6 h-6 rounded-full bg-purple-500"></div>
            <span className="text-xs font-bold text-center">Medium<br/>(65-141K)</span>
          </div>
          <div className="flex flex-col items-center space-y-2 p-3 bg-white rounded-lg">
            <div className="w-6 h-6 rounded-full bg-blue-500"></div>
            <span className="text-xs font-bold text-center">Balanced<br/>(162K)</span>
          </div>
          <div className="flex flex-col items-center space-y-2 p-3 bg-white rounded-lg">
            <div className="w-6 h-6 rounded-full bg-indigo-600"></div>
            <span className="text-xs font-bold text-center">Complete<br/>(162-168K)</span>
          </div>
          <div className="flex flex-col items-center space-y-2 p-3 bg-white rounded-lg">
            <div className="w-6 h-6 rounded-full bg-green-500"></div>
            <span className="text-xs font-bold text-center">Optimal<br/>(239K)</span>
          </div>
        </div>

        {/* Main chart with COMPLETELY SEPARATED points */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 mb-8">
          <ResponsiveContainer width="100%" height={650}>
            <ScatterChart margin={{ top: 40, right: 60, bottom: 100, left: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeWidth={1} />
              
              {/* Completely customized X axis for maximum separation */}
              <XAxis 
                type="number" 
                dataKey="x" 
                name="Position"
                domain={[0, 450]}
                ticks={xAxisTicks.map(t => t.value)}
                tickFormatter={(value) => {
                  const tick = xAxisTicks.find(t => t.value === value);
                  return tick ? tick.label : '';
                }}
                label={{ 
                  value: 'Model Groups by Parameter Complexity', 
                  position: 'insideBottom', 
                  offset: -30,
                  style: { textAnchor: 'middle', fontSize: '18px', fontWeight: 'bold' }
                }}
                tick={{ fontSize: 12, fontWeight: 'bold' }}
                height={120}
              />
              
              {/* Y axis with more space */}
              <YAxis 
                type="number" 
                dataKey="precision" 
                name="Precision"
                domain={[75, 100.5]}
                ticks={[76, 80, 85, 88, 90, 92, 94, 95, 96, 97, 98, 99, 99.5]}
                label={{ 
                  value: 'Precision (%)', 
                  angle: -90, 
                  position: 'insideLeft',
                  style: { textAnchor: 'middle', fontSize: '18px', fontWeight: 'bold' }
                }}
                tick={{ fontSize: 14, fontWeight: 'bold' }}
              />
              
              {/* Reference lines */}
              <defs>
                <pattern id="excellentPattern" patternUnits="userSpaceOnUse" width="4" height="4">
                  <rect width="4" height="4" fill="#10B981" opacity="0.1"/>
                  <path d="M 0,4 l 4,-4 M -1,1 l 2,-2 M 3,5 l 2,-2" stroke="#10B981" strokeWidth="0.5"/>
                </pattern>
                <pattern id="goodPattern" patternUnits="userSpaceOnUse" width="4" height="4">
                  <rect width="4" height="4" fill="#3B82F6" opacity="0.1"/>
                  <path d="M 0,4 l 4,-4 M -1,1 l 2,-2 M 3,5 l 2,-2" stroke="#3B82F6" strokeWidth="0.5"/>
                </pattern>
              </defs>
              
              {/* Excellent Zone */}
              <rect x={0} y={0} width={450} height={25} fill="url(#excellentPattern)" opacity="0.3"/>
              <text x={225} y={15} textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold">
                EXCELLENT ZONE (99%+)
              </text>
              
              {/* Good Zone */}
              <rect x={0} y={75} width={450} height={75} fill="url(#goodPattern)" opacity="0.2"/>
              <text x={225} y={90} textAnchor="middle" fill="#3B82F6" fontSize="14" fontWeight="bold">
                GOOD ZONE (96%+)
              </text>
              
              <Tooltip content={CustomTooltip} />
              
              <Scatter 
                data={data} 
                shape={<CustomDot />}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Summary by groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">99.43%</div>
            <div className="text-lg font-medium mb-1">BEST PRECISION</div>
            <div className="text-sm opacity-90">F-BSpline (239K parameters)</div>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">99.25%</div>
            <div className="text-lg font-medium mb-1">BEST BALANCE</div>
            <div className="text-sm opacity-90">Spectrogram (162K parameters)</div>
          </div>
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">96.42%</div>
            <div className="text-lg font-medium mb-1">MOST EFFICIENT</div>
            <div className="text-sm opacity-90">db3 Only (44K parameters)</div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t-2 border-gray-200 text-center">
          <p className="text-lg font-bold text-gray-700 mb-2">Dataset: RadComOta2.45GHz.hdf5</p>
          <p className="text-base text-gray-600">179,739 samples • 7 radar signal classes • 22 configurations evaluated</p>
          <p className="text-sm text-gray-500 mt-2">Points are grouped by complexity for maximum visual separation</p>
        </div>
      </div>
    </div>
  );
};

export default SeparatedScatterPlot;