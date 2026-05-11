import { Tractor, Factory, Package, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Examples() {
  return (
    <div className="bg-synphony-darker min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title text-center mb-8">Real-World Examples</h1>
        <p className="text-center text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          See how Quality Validator™ works with different robotics applications
        </p>

        {/* Example 1: Agricultural Robot */}
        <div className="mb-16">
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-synphony-darker rounded-full">
                <Tractor className="text-synphony-orange" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Agricultural Robot - Tomato Harvesting</h2>
                <p className="text-gray-400">Farm automation • Precise picking • Weather variations</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Original */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="text-sm px-2 py-1 bg-synphony-gray-light rounded">Original</span>
                  Sunny Day Recording
                </h3>
                <div className="bg-synphony-gray-light rounded-lg p-6 aspect-video flex items-center justify-center border-2 border-synphony-gray">
                  <div className="text-center">
                    <p className="text-gray-400 mb-2">🤖 Robot picking tomatoes</p>
                    <p className="text-sm text-gray-500">Sunny conditions, 2PM</p>
                    <p className="text-sm text-gray-500">Duration: 30 seconds</p>
                  </div>
                </div>
              </div>

              {/* Augmented */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="text-sm px-2 py-1 bg-synphony-orange/20 text-synphony-orange rounded">Augmented</span>
                  Rainy Weather Variation
                </h3>
                <div className="bg-synphony-gray-light rounded-lg p-6 aspect-video flex items-center justify-center border-2 border-synphony-orange/50">
                  <div className="text-center">
                    <p className="text-gray-400 mb-2">🌧️ Same motion, rainy conditions</p>
                    <p className="text-sm text-gray-500">AI-generated weather</p>
                    <p className="text-sm text-gray-500">Forte Engine™ augmentation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            <div className="bg-synphony-darker rounded-lg p-6">
              <h3 className="font-semibold mb-4">Analysis Results:</h3>
              
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Overall</p>
                  <p className="text-3xl font-bold text-synphony-orange">94/100</p>
                  <p className="text-green-400 text-sm">Excellent</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Motion</p>
                  <p className="text-3xl font-bold">96/100</p>
                  <p className="text-green-400 text-sm">✓ Consistent</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Lighting</p>
                  <p className="text-3xl font-bold">78/100</p>
                  <p className="text-yellow-400 text-sm">⚠ Minor issues</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Physics</p>
                  <p className="text-3xl font-bold">94/100</p>
                  <p className="text-green-400 text-sm">✓ Realistic</p>
                </div>
              </div>

              <div className="bg-synphony-gray rounded-lg p-4">
                <p className="font-semibold mb-2">Recommendation:</p>
                <p className="text-gray-400 text-sm">
                  ✅ Safe to train. Minor lighting adjustments detected (shadow angle at 0:23-0:45). Rain droplet rendering is excellent. Robot motion perfectly preserved.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Example 2: Warehouse Robot */}
        <div className="mb-16">
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-synphony-darker rounded-full">
                <Package className="text-synphony-orange" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Warehouse Robot - Package Sorting</h2>
                <p className="text-gray-400">Logistics • Object detection • High-speed operations</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Original */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="text-sm px-2 py-1 bg-synphony-gray-light rounded">Original</span>
                  Standard Lighting
                </h3>
                <div className="bg-synphony-gray-light rounded-lg p-6 aspect-video flex items-center justify-center border-2 border-synphony-gray">
                  <div className="text-center">
                    <p className="text-gray-400 mb-2">📦 Robot sorting packages</p>
                    <p className="text-sm text-gray-500">Normal warehouse lighting</p>
                    <p className="text-sm text-gray-500">Duration: 45 seconds</p>
                  </div>
                </div>
              </div>

              {/* Augmented */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="text-sm px-2 py-1 bg-synphony-orange/20 text-synphony-orange rounded">Augmented</span>
                  Low-Light Scenario
                </h3>
                <div className="bg-synphony-gray-light rounded-lg p-6 aspect-video flex items-center justify-center border-2 border-synphony-orange/50">
                  <div className="text-center">
                    <p className="text-gray-400 mb-2">🌙 Same actions, low light</p>
                    <p className="text-sm text-gray-500">Emergency lighting conditions</p>
                    <p className="text-sm text-gray-500">Forte Engine™ augmentation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            <div className="bg-synphony-darker rounded-lg p-6">
              <h3 className="font-semibold mb-4">Analysis Results:</h3>
              
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Overall</p>
                  <p className="text-3xl font-bold text-synphony-orange">91/100</p>
                  <p className="text-green-400 text-sm">Excellent</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Motion</p>
                  <p className="text-3xl font-bold">98/100</p>
                  <p className="text-green-400 text-sm">✓ Perfect</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Lighting</p>
                  <p className="text-3xl font-bold">85/100</p>
                  <p className="text-green-400 text-sm">✓ Good</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Physics</p>
                  <p className="text-3xl font-bold">89/100</p>
                  <p className="text-green-400 text-sm">✓ Strong</p>
                </div>
              </div>

              <div className="bg-synphony-gray rounded-lg p-4">
                <p className="font-semibold mb-2">Recommendation:</p>
                <p className="text-gray-400 text-sm">
                  ✅ Approved for training. Low-light rendering handled well. Package edge detection maintained accuracy. Robot arm movements flawlessly consistent.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Example 3: Manufacturing Robot */}
        <div className="mb-16">
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-synphony-darker rounded-full">
                <Factory className="text-synphony-orange" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Manufacturing Robot - Assembly Line</h2>
                <p className="text-gray-400">Industrial • Precision welding • Multi-angle views</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Original */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="text-sm px-2 py-1 bg-synphony-gray-light rounded">Original</span>
                  Front View, 90°
                </h3>
                <div className="bg-synphony-gray-light rounded-lg p-6 aspect-video flex items-center justify-center border-2 border-synphony-gray">
                  <div className="text-center">
                    <p className="text-gray-400 mb-2">🏭 Welding arm in action</p>
                    <p className="text-sm text-gray-500">Standard front camera</p>
                    <p className="text-sm text-gray-500">Duration: 25 seconds</p>
                  </div>
                </div>
              </div>

              {/* Augmented */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="text-sm px-2 py-1 bg-synphony-orange/20 text-synphony-orange rounded">Augmented</span>
                  Oblique View, 45°
                </h3>
                <div className="bg-synphony-gray-light rounded-lg p-6 aspect-video flex items-center justify-center border-2 border-synphony-orange/50">
                  <div className="text-center">
                    <p className="text-gray-400 mb-2">📐 Same motion, different angle</p>
                    <p className="text-sm text-gray-500">AI-generated perspective</p>
                    <p className="text-sm text-gray-500">Forte Engine™ augmentation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analysis Results */}
            <div className="bg-synphony-darker rounded-lg p-6">
              <h3 className="font-semibold mb-4">Analysis Results:</h3>
              
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Overall</p>
                  <p className="text-3xl font-bold text-synphony-orange">97/100</p>
                  <p className="text-green-400 text-sm">Outstanding</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Motion</p>
                  <p className="text-3xl font-bold">99/100</p>
                  <p className="text-green-400 text-sm">✓ Flawless</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Lighting</p>
                  <p className="text-3xl font-bold">92/100</p>
                  <p className="text-green-400 text-sm">✓ Excellent</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Physics</p>
                  <p className="text-3xl font-bold">98/100</p>
                  <p className="text-green-400 text-sm">✓ Perfect</p>
                </div>
              </div>

              <div className="bg-synphony-gray rounded-lg p-4">
                <p className="font-semibold mb-2">Recommendation:</p>
                <p className="text-gray-400 text-sm">
                  ✅ Exceptional quality. Camera angle transformation handled perfectly. Perspective shifts accurate. Zero artifacts detected. Ready for production training.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="card text-center bg-synphony-gray border border-synphony-orange/30">
          <h3 className="text-2xl font-bold mb-4">Try It With Your Data</h3>
          <p className="text-gray-400 mb-6">
            Upload your own robotics videos and see how Quality Validator™ performs
          </p>
          <Link to="/analyzer" className="btn-primary inline-flex items-center gap-2 justify-center">
            Open Analyzer
            <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
