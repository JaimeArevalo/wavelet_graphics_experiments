import React, { useState } from 'react';
import { FaChartBar, FaProjectDiagram, FaLayerGroup, FaChartLine, FaNetworkWired } from 'react-icons/fa';
import ComparativeAnalysis from './Comparative_analysis';
import ScatterPlotPrecisionParameters from './scatter_plot_precision_parameters';
import SeparatedScatterPlot from './SeparatedScatterPlot';
import EfficiencyChart from './EfficiencyChart';
import CNNArchitecture from './CNNArchitecture';

const App = () => {
  const [selectedView, setSelectedView] = useState<string | null>(null);

  const views = [
    { id: 'comparative', name: 'Comparative Analysis', icon: FaChartBar as React.ComponentType<any>, iconClass: 'text-4xl text-emerald-500 mb-3', component: ComparativeAnalysis, desc: 'Visual and metric comparison between classification models.' },
    { id: 'scatter', name: 'Scatter Plot', icon: FaProjectDiagram as React.ComponentType<any>, iconClass: 'text-4xl text-blue-500 mb-3', component: ScatterPlotPrecisionParameters, desc: 'Precision vs complexity in an interactive scatter plot.' },
    { id: 'separated', name: 'Separated Plot', icon: FaLayerGroup as React.ComponentType<any>, iconClass: 'text-4xl text-purple-500 mb-3', component: SeparatedScatterPlot, desc: 'Computational efficiency and visual separation of models.' },
    { id: 'efficiency', name: 'Efficiency Chart', icon: FaChartLine as React.ComponentType<any>, iconClass: 'text-4xl text-orange-500 mb-3', component: EfficiencyChart, desc: 'Detailed efficiency analysis with precision vs parameters chart.' },
    { id: 'architecture', name: 'CNN Architecture', icon: FaNetworkWired as React.ComponentType<any>, iconClass: 'text-4xl text-indigo-500 mb-3', component: CNNArchitecture, desc: 'Detailed CNN architecture visualization and layer breakdown.' }
  ];

  const renderSelectedView = () => {
    const view = views.find(v => v.id === selectedView);
    if (!view) return null;
    const Component = view.component;
    return <Component />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-slate-50 to-emerald-100 relative overflow-hidden">
      {/* Animated decorative background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-200 to-blue-200 rounded-full opacity-40 blur-3xl animate-pulse" style={{ filter: 'blur(80px)' }}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-purple-200 to-blue-100 rounded-full opacity-30 blur-2xl animate-pulse delay-2000" style={{ filter: 'blur(60px)' }}></div>
      </div>
      <div className="container mx-auto px-4 py-16 relative z-10">
        {!selectedView ? (
          // Landing page
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 shadow-lg animate-fade-in">
                  {React.createElement(FaChartBar as React.ComponentType<any>, { className: 'text-white text-5xl' })}
                </span>
              </div>
              <h1 className="text-5xl font-extrabold text-gray-800 mb-3 tracking-tight drop-shadow-lg animate-fade-in">
                Radar Signal Dashboard
              </h1>
              <p className="text-2xl text-gray-500 font-medium mb-2 animate-fade-in delay-200">
                Advanced visualization of radar signal classification models
              </p>
              <p className="text-base text-gray-400 animate-fade-in delay-300">
                Explore the performance, precision and efficiency of different architectures
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
              {views.map((view, idx) => {
                const Icon = view.icon;
                return (
                  <button
                    key={view.id}
                    onClick={() => setSelectedView(view.id)}
                    className={
                      `group bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border-2 border-transparent hover:border-blue-400 hover:scale-105 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden` +
                      (idx === 1 ? ' md:-mt-8 md:mb-8' : '')
                    }
                  >
                    <span className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-full opacity-30 blur-2xl z-0"></span>
                    <div className="z-10">{React.createElement(Icon, { className: view.iconClass })}</div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2 z-10 group-hover:text-blue-600 transition-colors">
                      {view.name}
                    </h2>
                    <p className="text-sm text-gray-600 mb-2 z-10">
                      {view.desc}
                    </p>
                    <span className="inline-block mt-4 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 text-white font-semibold shadow group-hover:from-emerald-400 group-hover:to-blue-500 transition-all">
                      Explore
                    </span>
                  </button>
                );
              })}
            </div>
            <footer className="text-center text-gray-400 text-sm mt-8 animate-fade-in delay-500">
              Dataset: <span className="font-semibold text-gray-500">RadComOta2.45GHz.hdf5</span> • 179,739 samples • 7 radar signal classes
            </footer>
          </div>
        ) : (
          // Selected view
          <div>
            <button
              onClick={() => setSelectedView(null)}
              className="mb-6 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              ← Back to home
            </button>
            {renderSelectedView()}
          </div>
        )}
      </div>
    </div>
  );
};

export default App; 