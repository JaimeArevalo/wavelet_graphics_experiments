import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

interface DataPoint {
  name: string;
  precision: number;
  parameters: number;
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

const ScatterPlotPrecisionParameters = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Complete data for scatter plot
  const scatterData = [
    // Combined Vector (Wavelet+Spectrogram+FFT)
    { name: 'db1 (Combined)', precision: 98.04, parameters: 161.8, category: 'Combined Vector', color: '#8B5CF6', size: 12 },
    { name: 'db2 (Combined)', precision: 97.74, parameters: 163.6, category: 'Combined Vector', color: '#8B5CF6', size: 11 },
    { name: 'db3 (Combined)', precision: 98.60, parameters: 165.1, category: 'Combined Vector', color: '#8B5CF6', size: 14 },
    { name: 'db4 (Combined)', precision: 97.72, parameters: 166.9, category: 'Combined Vector', color: '#8B5CF6', size: 11 },
    { name: 'db5 (Combined)', precision: 98.21, parameters: 167.9, category: 'Combined Vector', color: '#8B5CF6', size: 12 },
    
    // Wavelet Only (Daubechies)
    { name: 'db1', precision: 96.06, parameters: 42.4, category: 'Daubechies Only', color: '#10B981', size: 10 },
    { name: 'db2', precision: 96.10, parameters: 43.3, category: 'Daubechies Only', color: '#10B981', size: 10 },
    { name: 'db3', precision: 96.42, parameters: 44.0, category: 'Daubechies Only', color: '#10B981', size: 11 },
    { name: 'db4', precision: 96.40, parameters: 44.9, category: 'Daubechies Only', color: '#10B981', size: 11 },
    { name: 'db5', precision: 95.47, parameters: 45.4, category: 'Daubechies Only', color: '#10B981', size: 9 },
    
    // Wavelet Only (Symlets)
    { name: 'sym2', precision: 96.06, parameters: 43.3, category: 'Symlets Only', color: '#F59E0B', size: 10 },
    { name: 'sym6', precision: 96.23, parameters: 46.3, category: 'Symlets Only', color: '#F59E0B', size: 10 },
    { name: 'sym10', precision: 96.34, parameters: 49.4, category: 'Symlets Only', color: '#F59E0B', size: 11 },
    { name: 'sym14', precision: 96.14, parameters: 52.5, category: 'Symlets Only', color: '#F59E0B', size: 10 },
    { name: 'sym18', precision: 96.22, parameters: 55.6, category: 'Symlets Only', color: '#F59E0B', size: 10 },
    
    // Special Wavelets
    { name: 'Discrete Meyer', precision: 96.05, parameters: 65.5, category: 'Special Wavelets', color: '#EF4444', size: 10 },
    { name: 'Mexican Hat', precision: 91.35, parameters: 1025.4, category: 'Special Wavelets', color: '#EF4444', size: 6 },
    { name: 'Morlet', precision: 95.25, parameters: 992.6, category: 'Special Wavelets', color: '#EF4444', size: 9 },
    { name: 'Shannon', precision: 88.96, parameters: 140.7, category: 'Special Wavelets', color: '#EF4444', size: 5 },
    { name: 'Frequency B-Spline', precision: 99.43, parameters: 239.0, category: 'Special Wavelets', color: '#EF4444', size: 16 },
    
    // Base Models
    { name: 'Spectrogram', precision: 99.25, parameters: 161.9, category: 'Base Models', color: '#6366F1', size: 15 },
    { name: 'FFT', precision: 76.92, parameters: 1.1, category: 'Base Models', color: '#6366F1', size: 4 },
  ];

  const categories = [
    { value: 'all', label: 'All Models', color: '#64748B' },
    { value: 'Combined Vector', label: 'Combined Vector', color: '#8B5CF6' },
    { value: 'Daubechies Only', label: 'Daubechies Only', color: '#10B981' },
    { value: 'Symlets Only', label: 'Symlets Only', color: '#F59E0B' },
    { value: 'Special Wavelets', label: 'Special Wavelets', color: '#EF4444' },
    { value: 'Base Models', label: 'Base Models', color: '#6366F1' }
  ];

  const artificialX = [
    10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
    110, 120, 130, 140, 150, 160, 170, 180, 190, 200,
    210, 220, 230, 240
  ];

  const filteredData = selectedCategory === 'all'
    ? scatterData.map((d, i) => ({ ...d, x: artificialX[i] || (i * 10 + 10) }))
    : scatterData.filter(item => item.category === selectedCategory);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 border-2 border-gray-200 rounded-xl shadow-lg">
          <p className="font-bold text-lg text-gray-800 mb-2">{data.name}</p>
          <p className="text-sm text-gray-600 mb-3 font-medium">{data.category}</p>
          <div className="space-y-1">
            <p className="text-base font-semibold">
              <span className="text-green-600">Precision:</span> {data.precision}%
            </p>
            <p className="text-base font-semibold">
              <span className="text-blue-600">Parameters:</span> {data.parameters}K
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
          cx={cx} 
          cy={cy} 
          r={payload.size} 
          fill={payload.color}
          stroke="white"
          strokeWidth={3}
          className="drop-shadow-lg hover:drop-shadow-xl transition-all duration-200"
          style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' }}
        />
        <text 
          x={cx} 
          y={cy - payload.size - 8} 
          textAnchor="middle" 
          className="fill-gray-800 font-bold text-sm"
          style={{ fontSize: '12px', fontWeight: 'bold' }}
        >
          {payload.precision}%
        </text>
      </g>
    );
  };

  // Dynamic statistics
  const stats = {
    count: filteredData.length,
    maxPrecision: Math.max(...filteredData.map(d => d.precision)),
    minParameters: Math.min(...filteredData.map(d => d.parameters)),
    avgPrecision: (filteredData.reduce((acc, d) => acc + d.precision, 0) / filteredData.length).toFixed(1)
  };

  const bestModel = filteredData.find(d => d.precision === stats.maxPrecision);
  const mostEfficient = filteredData.find(d => d.parameters === stats.minParameters);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Efficiency Analysis: Precision vs Complexity
          </h1>
          <p className="text-xl text-gray-600">
            Radar Signal Classification using Wavelet Transforms
          </p>
          <p className="text-lg text-gray-500 mt-2">
            Each point represents a different model • Size proportional to performance
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <label className="block text-lg font-bold text-gray-700 mb-4">
            Filter by model category:
          </label>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 border-2 ${
                  selectedCategory === category.value
                    ? 'text-white shadow-lg transform scale-105 border-transparent'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300 hover:border-gray-400'
                }`}
                style={{
                  backgroundColor: selectedCategory === category.value ? category.color : undefined
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Scatter Plot */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 border border-blue-100">
          <ResponsiveContainer width="100%" height={550}>
            <ScatterChart margin={{ top: 40, right: 40, bottom: 80, left: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeWidth={1} />
              <XAxis
                type="number"
                dataKey={selectedCategory === 'all' ? 'x' : 'parameters'}
                name={selectedCategory === 'all' ? 'Artificial Separation' : 'Parameters (K)'}
                scale={selectedCategory === 'all' ? undefined : 'log'}
                domain={selectedCategory === 'all' ? [0, 250] : ['dataMin', 'dataMax']}
                tick={{ fontSize: 16, fontWeight: 'bold', fill: '#374151' }}
                tickFormatter={selectedCategory === 'all'
                  ? (value) => ''
                  : (value) => `${value.toFixed(0)}K`}
                label={{
                  value: selectedCategory === 'all'
                    ? 'Models (Artificially Separated)'
                    : 'Number of Parameters (Thousands) - Logarithmic Scale',
                  position: 'insideBottom',
                  offset: -20,
                  style: { textAnchor: 'middle', fontSize: '18px', fontWeight: 'bold', fill: '#1f2937' }
                }}
              />
              <YAxis
                type="number"
                dataKey="precision"
                name="Precision (%)"
                domain={[75, 100]}
                tick={{ fontSize: 16, fontWeight: 'bold', fill: '#374151' }}
                tickFormatter={(value) => `${value}%`}
                label={{
                  value: 'Precision (%)',
                  angle: -90,
                  position: 'insideLeft',
                  style: { textAnchor: 'middle', fontSize: '18px', fontWeight: 'bold', fill: '#1f2937' }
                }}
              />
              <Tooltip content={CustomTooltip} />
              <Scatter
                data={filteredData}
                fill="#8884d8"
                shape={<CustomDot />}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Featured Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl p-6 text-white text-center shadow-lg">
            <div className="text-3xl font-bold mb-2">{stats.maxPrecision}%</div>
            <div className="text-sm opacity-90 font-medium">BEST PRECISION</div>
            <div className="text-xs mt-1 opacity-75">{bestModel?.name}</div>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center shadow-lg">
            <div className="text-3xl font-bold mb-2">{stats.minParameters}K</div>
            <div className="text-sm opacity-90 font-medium">MOST EFFICIENT</div>
            <div className="text-xs mt-1 opacity-75">{mostEfficient?.name}</div>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white text-center shadow-lg">
            <div className="text-3xl font-bold mb-2">{stats.avgPrecision}%</div>
            <div className="text-sm opacity-90 font-medium">AVERAGE</div>
            <div className="text-xs mt-1 opacity-75">Mean Precision</div>
          </div>
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center shadow-lg">
            <div className="text-3xl font-bold mb-2">{stats.count}</div>
            <div className="text-sm opacity-90 font-medium">MODELS</div>
            <div className="text-xs mt-1 opacity-75">Evaluated</div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Top Performers */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              🏆 Top 5 Models
            </h3>
            <div className="space-y-3">
              {filteredData
                .sort((a, b) => b.precision - a.precision)
                .slice(0, 5)
                .map((model, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: model.color }}
                      ></div>
                      <span className="font-medium text-gray-800">{model.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">{model.precision}%</div>
                      <div className="text-sm text-gray-500">{model.parameters}K</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Efficiency Zones */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              🎯 Efficiency Zones
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                <div className="font-bold text-green-800">Optimal Zone</div>
                <div className="text-sm text-green-700">High precision (&gt;99%) with moderate parameters</div>
                <div className="text-xs text-green-600 mt-1">F-BSpline, Spectrogram</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <div className="font-bold text-blue-800">Balanced Zone</div>
                <div className="text-sm text-blue-700">Good performance (97-98%) with medium resources</div>
                <div className="text-xs text-blue-600 mt-1">Combined Vector</div>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                <div className="font-bold text-yellow-800">Efficient Zone</div>
                <div className="text-sm text-yellow-700">Acceptable precision (95-96%) with few resources</div>
                <div className="text-xs text-yellow-600 mt-1">Wavelets Only</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600 font-medium">
            Dataset: RadComOta2.45GHz.hdf5 • 179,739 samples • 7 radar signal classes
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Each point shows the relationship between computational complexity and classification performance
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScatterPlotPrecisionParameters;