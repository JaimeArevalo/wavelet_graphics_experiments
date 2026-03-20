import React from 'react';
import { FaLayerGroup, FaFilter, FaChartBar, FaNetworkWired, FaCog, FaArrowDown } from 'react-icons/fa';

const CNNArchitecture: React.FC = () => {
  const layers = [
    {
      id: 1,
      name: 'Input Layer',
      type: 'input',
      description: 'Spectrogram representation',
      details: '(33, 7, 1)',
      color: 'bg-blue-400',
      icon: FaLayerGroup
    },
    {
      id: 2,
      name: 'Conv2D Layer 1',
      type: 'conv',
      description: '32 filters, 3×3 kernel',
      details: 'ReLU activation',
      color: 'bg-red-500',
      icon: FaFilter
    },
    {
      id: 3,
      name: 'ReLU',
      type: 'activation',
      description: 'Rectified Linear Unit',
      details: 'Activation function',
      color: 'bg-gray-300',
      icon: FaCog
    },
    {
      id: 4,
      name: 'BatchNormalization',
      type: 'norm',
      description: 'Channel-wise normalization',
      details: 'Normalization layer',
      color: 'bg-gray-600',
      icon: FaCog
    },
    {
      id: 5,
      name: 'MaxPooling2D',
      type: 'pool',
      description: '(2,1) pooling',
      details: 'Output: 32×4×33',
      color: 'bg-green-500',
      icon: FaChartBar
    },
    {
      id: 6,
      name: 'Dropout',
      type: 'dropout',
      description: '30% dropout rate',
      details: 'Prevent overfitting',
      color: 'bg-yellow-500',
      icon: FaNetworkWired
    },
    {
      id: 7,
      name: 'Conv2D Layer 2',
      type: 'conv',
      description: '64 filters, 3×3 kernel',
      details: 'ReLU activation',
      color: 'bg-red-500',
      icon: FaFilter
    },
    {
      id: 8,
      name: 'ReLU',
      type: 'activation',
      description: 'Rectified Linear Unit',
      details: 'Activation function',
      color: 'bg-gray-300',
      icon: FaCog
    },
    {
      id: 9,
      name: 'BatchNormalization',
      type: 'norm',
      description: 'Additional normalization',
      details: 'Normalization layer',
      color: 'bg-gray-600',
      icon: FaCog
    },
    {
      id: 10,
      name: 'MaxPooling2D',
      type: 'pool',
      description: '(2,1) pooling',
      details: 'Output: 64×2×33',
      color: 'bg-green-500',
      icon: FaChartBar
    },
    {
      id: 11,
      name: 'Dropout',
      type: 'dropout',
      description: '30% dropout rate',
      details: 'Prevent overfitting',
      color: 'bg-yellow-500',
      icon: FaNetworkWired
    },
    {
      id: 12,
      name: 'Conv2D Layer 3',
      type: 'conv',
      description: '128 filters, 3×3 kernel',
      details: 'ReLU activation',
      color: 'bg-red-500',
      icon: FaFilter
    },
    {
      id: 13,
      name: 'ReLU',
      type: 'activation',
      description: 'Rectified Linear Unit',
      details: 'Activation function',
      color: 'bg-gray-300',
      icon: FaCog
    },
    {
      id: 14,
      name: 'BatchNormalization',
      type: 'norm',
      description: 'Final normalization',
      details: 'Normalization layer',
      color: 'bg-gray-600',
      icon: FaCog
    },
    {
      id: 15,
      name: 'MaxPooling2D',
      type: 'pool',
      description: '(2,1) pooling',
      details: 'Output: 128×1×33',
      color: 'bg-green-500',
      icon: FaChartBar
    },
    {
      id: 16,
      name: 'Dropout',
      type: 'dropout',
      description: '30% dropout rate',
      details: 'Prevent overfitting',
      color: 'bg-yellow-500',
      icon: FaNetworkWired
    },
    {
      id: 17,
      name: 'Global Average Pooling',
      type: 'pool',
      description: 'Global pooling',
      details: 'Output: 128 features',
      color: 'bg-purple-500',
      icon: FaChartBar
    },
    {
      id: 18,
      name: 'Dense Layer',
      type: 'dense',
      description: '7 neurons',
      details: 'Fully connected layer',
      color: 'bg-blue-700',
      icon: FaLayerGroup
    },
    {
      id: 19,
      name: 'Softmax',
      type: 'output',
      description: 'Softmax activation',
      details: '7 classes output',
      color: 'bg-blue-700',
      icon: FaLayerGroup
    }
  ];

  const getLayerIcon = (layer: any) => {
    const Icon = layer.icon;
    return <Icon className="text-white text-2xl" />;
  };

  const getLayerTypeColor = (type: string) => {
    switch (type) {
      case 'input': return 'border-blue-400 bg-blue-50';
      case 'conv': return 'border-red-500 bg-red-50';
      case 'activation': return 'border-gray-300 bg-gray-50';
      case 'norm': return 'border-gray-600 bg-gray-100';
      case 'pool': return 'border-green-500 bg-green-50';
      case 'dropout': return 'border-yellow-500 bg-yellow-50';
      case 'dense': return 'border-blue-700 bg-blue-50';
      case 'output': return 'border-blue-700 bg-blue-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            CNN Architecture Visualization
          </h1>
          <p className="text-xl text-gray-600">
            Convolutional Neural Network for Radar Signal Classification
          </p>
          <p className="text-lg text-gray-500 mt-2">
            Detailed breakdown of the 19-layer architecture
          </p>
        </div>

        {/* Architecture Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl font-bold mb-2">19</div>
            <div className="text-sm opacity-90 font-medium">TOTAL LAYERS</div>
            <div className="text-xs mt-1 opacity-75">Complete architecture</div>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl font-bold mb-2">3</div>
            <div className="text-sm opacity-90 font-medium">CONV BLOCKS</div>
            <div className="text-xs mt-1 opacity-75">32, 64, 128 filters</div>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl font-bold mb-2">7</div>
            <div className="text-sm opacity-90 font-medium">OUTPUT CLASSES</div>
            <div className="text-xs mt-1 opacity-75">Radar signal types</div>
          </div>
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white text-center">
            <div className="text-3xl font-bold mb-2">128</div>
            <div className="text-sm opacity-90 font-medium">FINAL FEATURES</div>
            <div className="text-xs mt-1 opacity-75">After global pooling</div>
          </div>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
            🎨 Layer Type Legend
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-400 rounded"></div>
              <span className="text-sm font-medium">Input</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm font-medium">Conv2D</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <span className="text-sm font-medium">ReLU</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-600 rounded"></div>
              <span className="text-sm font-medium">BatchNorm</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm font-medium">MaxPool</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-sm font-medium">Dropout</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span className="text-sm font-medium">GlobalAvgPool</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-700 rounded"></div>
              <span className="text-sm font-medium">Dense/Softmax</span>
            </div>
          </div>
        </div>

        {/* Layer Visualization */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Layer-by-Layer Architecture
          </h2>
          
          <div className="space-y-3">
            {layers.map((layer, index) => (
              <div key={layer.id} className="relative">
                {/* Connection Line */}
                {index > 0 && (
                  <div className="absolute left-8 top-0 w-0.5 h-3 bg-gray-300 transform -translate-y-3"></div>
                )}
                
                <div className="flex items-center space-x-4">
                  {/* Layer Number */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-700">{layer.id}</span>
                  </div>
                  
                  {/* Layer Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full ${layer.color} flex items-center justify-center shadow-lg`}>
                    {getLayerIcon(layer)}
                  </div>
                  
                  {/* Layer Details */}
                  <div className={`flex-1 p-3 rounded-lg border-2 ${getLayerTypeColor(layer.type)}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-base font-bold text-gray-800 mb-1">{layer.name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{layer.description}</p>
                        <p className="text-xs text-gray-500">{layer.details}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold text-white ${layer.color}`}>
                          {layer.type.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Layer Types Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              🏗️ Layer Types Breakdown
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium text-blue-800">Input Layer</span>
                <span className="text-sm text-blue-600">1 layer</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <span className="font-medium text-red-800">Convolutional Layers</span>
                <span className="text-sm text-red-600">3 layers</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-800">ReLU Activation</span>
                <span className="text-sm text-gray-600">3 layers</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                <span className="font-medium text-gray-800">Batch Normalization</span>
                <span className="text-sm text-gray-600">3 layers</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="font-medium text-green-800">MaxPooling</span>
                <span className="text-sm text-green-600">4 layers</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <span className="font-medium text-yellow-800">Dropout</span>
                <span className="text-sm text-yellow-600">3 layers</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <span className="font-medium text-purple-800">Global Pooling</span>
                <span className="text-sm text-purple-600">1 layer</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium text-blue-800">Dense/Output</span>
                <span className="text-sm text-blue-600">2 layers</span>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              ⚡ Key Architecture Features
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                <div className="font-bold text-green-800">Progressive Filter Increase</div>
                <div className="text-sm text-green-700">32 → 64 → 128 filters</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <div className="font-bold text-blue-800">Regularization</div>
                <div className="text-sm text-blue-700">30% dropout after each conv block</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                <div className="font-bold text-purple-800">Batch Normalization</div>
                <div className="text-sm text-purple-700">After each convolutional layer</div>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                <div className="font-bold text-orange-800">Spatial Reduction</div>
                <div className="text-sm text-orange-700">(2,1) pooling for dimension reduction</div>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-500">
                <div className="font-bold text-indigo-800">Global Pooling</div>
                <div className="text-sm text-indigo-700">Reduces to 128 features</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600 font-medium">
            CNN Architecture for Radar Signal Classification
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Optimized for spectrogram input (33×7×1) with 7 output classes
          </p>
        </div>
      </div>
    </div>
  );
};

export default CNNArchitecture; 