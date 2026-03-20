import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EfficiencyChart: React.FC = () => {
  // Efficiency data matching the chart in the image
  const efficiencyData = [
    { name: 'FFT', precision: 76.92, parameters: 1.063, efficiency: 72.4, category: 'Ultra Light' },
    { name: 'db4 Only', precision: 96.40, parameters: 44.9, efficiency: 2.1, category: 'Light' },
    { name: 'db3 Only', precision: 96.42, parameters: 44.0, efficiency: 2.2, category: 'Light' },
    { name: 'F-BSpline', precision: 99.43, parameters: 239.0, efficiency: 0.42, category: 'Optimal' },
    { name: 'Spectrogram', precision: 99.25, parameters: 161.9, efficiency: 0.61, category: 'Balanced' },
    { name: 'db3 Combined', precision: 98.60, parameters: 165.1, efficiency: 0.60, category: 'Complete' }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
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

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Computational Efficiency Analysis
          </h1>
          <p className="text-xl text-gray-600">
            Precision vs Model Complexity (Parameters in Thousands)
          </p>
          <p className="text-lg text-gray-500 mt-2">
            Analysis of radar signal classification models using wavelet transforms
          </p>
        </div>

        {/* Main Chart */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 border border-blue-100">
          <ResponsiveContainer width="100%" height={450}>
            <AreaChart data={efficiencyData.sort((a, b) => a.parameters - b.parameters)} 
                       margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="parameters" 
                tick={{ fontSize: 14, fontWeight: 'bold' }}
                label={{ 
                  value: 'Parameters (Thousands)', 
                  position: 'insideBottom', 
                  offset: -15,
                  style: { textAnchor: 'middle', fontSize: '16px', fontWeight: 'bold' }
                }}
              />
              <YAxis 
                domain={[70, 100]}
                tick={{ fontSize: 14, fontWeight: 'bold' }}
                label={{ 
                  value: 'Precision (%)', 
                  angle: -90, 
                  position: 'insideLeft',
                  style: { textAnchor: 'middle', fontSize: '16px', fontWeight: 'bold' }
                }}
              />
              <Tooltip 
                content={CustomTooltip}
                formatter={(value, name) => {
                  if (name === 'precision') return [`${value}%`, 'Precision'];
                  return [value, name];
                }}
                labelFormatter={(label) => `${label}K parameters`}
              />
              <Area 
                type="monotone" 
                dataKey="precision" 
                stroke="#3B82F6" 
                fill="url(#colorPrecision)" 
                strokeWidth={3}
              />
              <defs>
                <linearGradient id="colorPrecision" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Efficiency Table */}
        <div className="mt-6 overflow-hidden rounded-lg border border-gray-200">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-base font-bold text-gray-800">Model</th>
                <th className="px-6 py-4 text-center text-base font-bold text-gray-800">Precision</th>
                <th className="px-6 py-4 text-center text-base font-bold text-gray-800">Parameters</th>
                <th className="px-6 py-4 text-center text-base font-bold text-gray-800">Category</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {efficiencyData.map((model, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-base font-bold text-gray-900">{model.name}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-base font-bold bg-green-100 text-green-800">
                      {model.precision}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-base font-semibold text-gray-700">
                    {model.parameters}K
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                      model.category === 'Optimal' ? 'bg-blue-100 text-blue-800' :
                      model.category === 'Balanced' ? 'bg-purple-100 text-purple-800' :
                      model.category === 'Light' ? 'bg-yellow-100 text-yellow-800' :
                      model.category === 'Ultra Light' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {model.category}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl font-bold mb-2">99.43%</div>
            <div className="text-sm opacity-90 font-medium">BEST PRECISION</div>
            <div className="text-xs mt-1 opacity-75">F-BSpline (239K parameters)</div>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl font-bold mb-2">99.25%</div>
            <div className="text-sm opacity-90 font-medium">BEST BALANCE</div>
            <div className="text-xs mt-1 opacity-75">Spectrogram (162K parameters)</div>
          </div>
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl font-bold mb-2">96.42%</div>
            <div className="text-sm opacity-90 font-medium">MOST EFFICIENT</div>
            <div className="text-xs mt-1 opacity-75">db3 Only (44K parameters)</div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600 font-medium">
            Dataset: RadComOta2.45GHz.hdf5 • 179,739 samples • 7 radar signal classes
          </p>
          <p className="text-sm text-gray-500 mt-2">
            The chart shows the relationship between computational complexity and classification performance
          </p>
        </div>
      </div>
    </div>
  );
};

export default EfficiencyChart; 