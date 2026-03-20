import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Area, AreaChart, Cell } from 'recharts';

const ComparativeAnalysis = () => {
  const [currentView, setCurrentView] = useState(0);

  // Data organized by categories
  const topPerformers = [
    { name: 'Frequency B-Spline', precision: 99.43, parameters: 238983, category: 'Special Wavelet', color: '#10B981' },
    { name: 'Spectrogram Only', precision: 99.25, parameters: 161927, category: 'Base Model', color: '#3B82F6' },
    { name: 'db3 (Combined Vector)', precision: 98.60, parameters: 165127, category: 'Combined Vector', color: '#8B5CF6' },
    { name: 'db5 (Combined Vector)', precision: 98.21, parameters: 167943, category: 'Combined Vector', color: '#A855F7' },
    { name: 'db1 (Combined Vector)', precision: 98.04, parameters: 161799, category: 'Combined Vector', color: '#9333EA' }
  ];

  const categoryComparison = [
    { 
      category: 'Special Wavelets', 
      promedio: 94.21, 
      mejor: 99.43, 
      peor: 88.96, 
      modelos: 5,
      color: '#10B981',
      destacado: 'F-BSpline (99.43%)'
    },
    { 
      category: 'Combined Vector', 
      promedio: 98.06, 
      mejor: 98.60, 
      peor: 97.72, 
      modelos: 5,
      color: '#8B5CF6',
      destacado: 'db3 (98.60%)'
    },
    { 
      category: 'Daubechies Only', 
      promedio: 96.09, 
      mejor: 96.42, 
      peor: 95.47, 
      modelos: 5,
      color: '#F59E0B',
      destacado: 'db3 (96.42%)'
    },
    { 
      category: 'Symlets Only', 
      promedio: 96.20, 
      mejor: 96.34, 
      peor: 96.06, 
      modelos: 5,
      color: '#EF4444',
      destacado: 'sym10 (96.34%)'
    },
    { 
      category: 'Base Models', 
      promedio: 88.09, 
      mejor: 99.25, 
      peor: 76.92, 
      modelos: 2,
      color: '#6366F1',
      destacado: 'Spectrogram (99.25%)'
    }
  ];

  const efficiencyData = [
    { name: 'FFT', precision: 76.92, parameters: 1.063, efficiency: 72.4, category: 'Ultra Light' },
    { name: 'db4 Only', precision: 96.40, parameters: 44.9, efficiency: 2.1, category: 'Light' },
    { name: 'db3 Only', precision: 96.42, parameters: 44.0, efficiency: 2.2, category: 'Light' },
    { name: 'F-BSpline', precision: 99.43, parameters: 239.0, efficiency: 0.42, category: 'Optimal' },
    { name: 'Spectrogram', precision: 99.25, parameters: 161.9, efficiency: 0.61, category: 'Balanced' },
    { name: 'db3 Combined', precision: 98.60, parameters: 165.1, efficiency: 0.60, category: 'Complete' }
  ];

  const views = [
    // View 1: Top Performers
    <div key="top" className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Top 5 Highest Precision Models</h2>
        <p className="text-gray-600">Radar Signal Classification - Best Results</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <ResponsiveContainer width="100%" height={450}>
          <BarChart data={topPerformers} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              angle={-35}
              textAnchor="end"
              height={120}
              tick={{ fontSize: 14, fontWeight: 'bold' }}
              interval={0}
            />
            <YAxis 
              domain={[95, 100]}
              tick={{ fontSize: 14, fontWeight: 'bold' }}
              label={{ 
                value: 'Precision (%)', 
                angle: -90, 
                position: 'insideLeft',
                style: { textAnchor: 'middle', fontSize: '16px', fontWeight: 'bold' }
              }}
            />
            <Tooltip 
              formatter={(value, name) => [`${value}%`, 'Precision']}
              labelFormatter={(label) => `Model: ${label}`}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Bar 
              dataKey="precision" 
              fill="#8884d8"
              radius={[4, 4, 0, 0]}
            >
              {topPerformers.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        
        {/* Enhanced percentage labels */}
        <div className="grid grid-cols-5 gap-4 mt-6">
          {topPerformers.map((model, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
              <div className="font-bold text-2xl mb-2" style={{ color: model.color }}>
                {model.precision}%
              </div>
              <div className="text-sm font-medium text-gray-800 mb-1">
                {model.name}
              </div>
              <div className="text-xs text-gray-600">
                {model.parameters.toLocaleString()} parameters
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,

    // View 2: Comparison by Category
    <div key="category" className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Model Category Comparison</h2>
        <p className="text-gray-600">Average Performance and Range by Feature Type</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <ResponsiveContainer width="100%" height={450}>
          <BarChart data={categoryComparison} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey="category" 
              angle={-25}
              textAnchor="end"
              height={120}
              tick={{ fontSize: 13, fontWeight: 'bold' }}
              interval={0}
            />
            <YAxis 
              domain={[80, 100]}
              tick={{ fontSize: 14, fontWeight: 'bold' }}
              label={{ 
                value: 'Precision (%)', 
                angle: -90, 
                position: 'insideLeft',
                style: { textAnchor: 'middle', fontSize: '16px', fontWeight: 'bold' }
              }}
            />
            <Tooltip 
              formatter={(value, name) => {
                if (name === 'promedio') return [`${value}%`, 'Average'];
                if (name === 'mejor') return [`${value}%`, 'Best Result'];
                return [value, name];
              }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Bar dataKey="promedio" fill="#94a3b8" name="promedio" radius={[2, 2, 0, 0]} />
            <Bar dataKey="mejor" name="mejor" radius={[4, 4, 0, 0]}>
              {categoryComparison.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        
        {/* Category details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {categoryComparison.map((cat, index) => (
            <div key={index} className="p-4 border rounded-lg bg-gray-50">
              <div className="font-semibold text-gray-800 mb-2">{cat.category}</div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Average:</span>
                  <span className="font-medium">{cat.promedio}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Best:</span>
                  <span className="font-medium" style={{ color: cat.color }}>
                    {cat.mejor}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Models:</span>
                  <span className="font-medium">{cat.modelos}</span>
                </div>
                <div className="mt-2 pt-2 border-t text-xs text-gray-600">
                  Featured: {cat.destacado}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,

    // View 3: Efficiency Analysis
    <div key="efficiency" className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Computational Efficiency Analysis</h2>
        <p className="text-gray-600">Precision vs Model Complexity (Parameters in Thousands)</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6">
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
              formatter={(value, name) => {
                if (name === 'precision') return [`${value}%`, 'Precision'];
                return [value, name];
              }}
              labelFormatter={(label) => `${label}K parameters`}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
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
        
        {/* Efficiency table */}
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
      </div>
    </div>,

    // View 4: Executive Summary
    <div key="summary" className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Executive Summary</h2>
        <p className="text-gray-600">Key Metrics and Strategic Recommendations</p>
      </div>
      
      {/* Main metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl p-6 text-white text-center">
          <div className="text-3xl font-bold mb-2">99.43%</div>
          <div className="text-sm opacity-90">BEST PRECISION</div>
          <div className="text-xs mt-1">Frequency B-Spline</div>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center">
          <div className="text-3xl font-bold mb-2">99.25%</div>
          <div className="text-sm opacity-90">MOST BALANCED</div>
          <div className="text-xs mt-1">Spectrogram Only</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white text-center">
          <div className="text-3xl font-bold mb-2">98.06%</div>
          <div className="text-sm opacity-90">AVG. COMBINED</div>
          <div className="text-xs mt-1">Complete Vector</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center">
          <div className="text-3xl font-bold mb-2">1.1K</div>
          <div className="text-sm opacity-90">MOST EFFICIENT</div>
          <div className="text-xs mt-1">FFT Only</div>
        </div>
      </div>
      
      {/* Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🎯 Recommendations by Scenario</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium">Maximum Precision</div>
                <div className="text-sm text-gray-600">Frequency B-Spline (99.43%)</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium">Best Balance</div>
                <div className="text-sm text-gray-600">Spectrogram Only (99.25%)</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium">Embedded Systems</div>
                <div className="text-sm text-gray-600">db4 Only (96.40%)</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium">Ultra Light</div>
                <div className="text-sm text-gray-600">FFT Only (76.92%)</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 Key Insights</h3>
          <div className="space-y-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-sm font-medium text-green-800">Special Wavelets</div>
              <div className="text-xs text-green-600">F-BSpline outperforms all models</div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-sm font-medium text-blue-800">Combined Vector</div>
              <div className="text-xs text-blue-600">Consistent 97.7%-98.6%</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="text-sm font-medium text-purple-800">Wavelets Only</div>
              <div className="text-xs text-purple-600">Range 95.5%-96.4%</div>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <div className="text-sm font-medium text-yellow-800">Main Confusion</div>
              <div className="text-xs text-yellow-600">PULSED-MTI vs AM-combined</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        {/* Main header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Radar Signal Classification Analysis
          </h1>
          <p className="text-xl text-gray-600">
            Comparative Evaluation of Wavelet Transforms and Feature Extraction Techniques
          </p>
        </div>

        {/* View selector */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg bg-gray-100 p-1">
            {[
              'Top Performers',
              'By Categories', 
              'Efficiency',
              'Executive Summary'
            ].map((label, index) => (
              <button
                key={index}
                onClick={() => setCurrentView(index)}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  currentView === index
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Current view */}
        <div className="transition-all duration-300">
          {views[currentView]}
        </div>
        
        {/* Footer with metadata */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>Dataset: RadComOta2.45GHz.hdf5 • 179,739 samples • 7 radar signal classes</p>
          <p className="mt-1">Evaluation over 22 different model configurations</p>
        </div>
      </div>
    </div>
  );
};

export default ComparativeAnalysis;