import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Shield, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-synphony-darker">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-synphony-gray rounded-full text-sm text-synphony-orange border border-synphony-orange/30">
            Built for Synphony's Robotics Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Quality Validator™</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Trust your synthetic robotics data. Validate augmentation quality before training million-dollar robots.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/analyzer" className="btn-primary inline-flex items-center justify-center gap-2">
              Try Analyzer
              <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn-secondary inline-flex items-center justify-center">
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-synphony-orange">94%</div>
              <div className="text-sm text-gray-400 mt-1">Avg Quality Score</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-synphony-orange">2.5s</div>
              <div className="text-sm text-gray-400 mt-1">Analysis Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-synphony-orange">100%</div>
              <div className="text-sm text-gray-400 mt-1">Validation Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Quality Validation Matters</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Synphony generates synthetic data. Before training expensive robots, verify it's production-ready.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="card text-center group hover:border hover:border-synphony-orange/30">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-synphony-darker rounded-full">
                <CheckCircle2 className="text-synphony-orange" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Motion Consistency</h3>
            <p className="text-gray-400 leading-relaxed">
              Validate that augmented movements match physics and original motion patterns. Detect impossible trajectories.
            </p>
          </div>

          <div className="card text-center group hover:border hover:border-synphony-orange/30">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-synphony-darker rounded-full">
                <Zap className="text-synphony-orange" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Real-time Analysis</h3>
            <p className="text-gray-400 leading-relaxed">
              Get instant quality scores and detailed reports on your augmented datasets. Make decisions fast.
            </p>
          </div>

          <div className="card text-center group hover:border hover:border-synphony-orange/30">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-synphony-darker rounded-full">
                <Shield className="text-synphony-orange" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Risk Detection</h3>
            <p className="text-gray-400 leading-relaxed">
              Identify artifacts and inconsistencies before they corrupt your training data. Save time and money.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-synphony-gray py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400">Three steps to validated robotics data</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-synphony-orange rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload Videos</h3>
              <p className="text-gray-400">
                Upload original and augmented robotics videos side-by-side for comparison.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-synphony-orange rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Run Analysis</h3>
              <p className="text-gray-400">
                Our AI analyzes motion, lighting, physics, and detects artifacts automatically.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-synphony-orange rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Report</h3>
              <p className="text-gray-400">
                Receive detailed quality scores and recommendations for training safety.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/tutorial" className="btn-secondary inline-flex items-center gap-2">
              View Full Tutorial
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <TrendingUp className="mx-auto mb-6 text-synphony-orange" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Validate Your Data?
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Join leading robotics companies using quality validation to accelerate development safely.
          </p>
          <Link to="/analyzer" className="btn-primary inline-flex items-center gap-2">
            Start Analyzing Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
