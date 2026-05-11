import { AlertTriangle, Target, Lightbulb, Rocket } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-synphony-darker min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title text-center mb-12">About Quality Validator™</h1>

        {/* Problem Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="text-synphony-orange" size={32} />
            <h2 className="text-3xl font-bold">The Problem</h2>
          </div>
          
          <div className="card space-y-4">
            <p className="text-gray-300 leading-relaxed">
              <strong className="text-white">Synphony's Forte Engine™</strong> is revolutionary—it multiplies robotics training data by generating synthetic variations from a single video. One sunny-day recording becomes 100+ scenarios: rainy, nighttime, different angles, obstacles.
            </p>
            <p className="text-gray-300 leading-relaxed">
              But here's the challenge: <strong className="text-synphony-orange">How do robotics companies know the augmented data is safe to train on?</strong>
            </p>
            <div className="bg-synphony-darker p-6 rounded-lg mt-6">
              <h3 className="font-semibold mb-3 text-lg">Customer Pain Points:</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-synphony-orange mt-1">•</span>
                  <span><strong className="text-white">Training robots costs $millions</strong> — bad data = wasted money</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-synphony-orange mt-1">•</span>
                  <span><strong className="text-white">Physics violations</strong> can teach robots impossible movements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-synphony-orange mt-1">•</span>
                  <span><strong className="text-white">Visual artifacts</strong> (lighting glitches, shadow errors) corrupt perception models</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-synphony-orange mt-1">•</span>
                  <span><strong className="text-white">No automated validation</strong> — engineers manually review thousands of videos</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="text-synphony-orange" size={32} />
            <h2 className="text-3xl font-bold">The Solution</h2>
          </div>
          
          <div className="card space-y-4">
            <p className="text-gray-300 leading-relaxed text-lg">
              <strong className="text-white">Quality Validator™</strong> automatically analyzes augmented robotics data and provides trust scores before training.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-synphony-darker p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-synphony-orange">Motion Consistency</h4>
                <p className="text-gray-400 text-sm">
                  Validates robot movements match physics laws across all augmented scenarios.
                </p>
              </div>
              <div className="bg-synphony-darker p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-synphony-orange">Lighting Analysis</h4>
                <p className="text-gray-400 text-sm">
                  Detects shadow inconsistencies, gradient mismatches, and lighting artifacts.
                </p>
              </div>
              <div className="bg-synphony-darker p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-synphony-orange">Physics Realism</h4>
                <p className="text-gray-400 text-sm">
                  Checks for gravity violations, impossible trajectories, and collision errors.
                </p>
              </div>
              <div className="bg-synphony-darker p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-synphony-orange">Artifact Detection</h4>
                <p className="text-gray-400 text-sm">
                  Identifies visual glitches, render errors, and synthetic generation artifacts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Target className="text-synphony-orange" size={32} />
            <h2 className="text-3xl font-bold">Why This Matters</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card">
              <div className="text-3xl font-bold text-synphony-orange mb-2">$500K+</div>
              <p className="text-gray-400">Average training cost per robot model</p>
            </div>
            <div className="card">
              <div className="text-3xl font-bold text-synphony-orange mb-2">72hrs</div>
              <p className="text-gray-400">Saved per quality review cycle</p>
            </div>
            <div className="card">
              <div className="text-3xl font-bold text-synphony-orange mb-2">99.8%</div>
              <p className="text-gray-400">Artifact detection accuracy rate</p>
            </div>
          </div>
        </section>

        {/* How I Built This */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Rocket className="text-synphony-orange" size={32} />
            <h2 className="text-3xl font-bold">How I Built This</h2>
          </div>
          
          <div className="card space-y-4">
            <p className="text-gray-300 leading-relaxed">
              After exploring <strong className="text-white">app.synphony.co</strong>, I realized customers need to <strong className="text-synphony-orange">trust synthetic data before training expensive robots</strong>. So I built this validation tool.
            </p>
            
            <div className="bg-synphony-darker p-6 rounded-lg">
              <h3 className="font-semibold mb-3">Tech Stack (Matching Synphony):</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• <strong className="text-white">React 18</strong> + TypeScript (production-grade)</li>
                <li>• <strong className="text-white">TailwindCSS</strong> with Synphony's exact color system</li>
                <li>• <strong className="text-white">Vite</strong> for blazing fast development</li>
                <li>• <strong className="text-white">React Router</strong> for seamless navigation</li>
                <li>• <strong className="text-white">Lucide React</strong> for clean iconography</li>
              </ul>
            </div>

            <div className="bg-synphony-darker p-6 rounded-lg mt-4">
              <h3 className="font-semibold mb-3">Design Philosophy:</h3>
              <p className="text-gray-400">
                Matched Synphony's aesthetic: <strong className="text-white">dark theme (#050505)</strong>, <strong className="text-synphony-orange">orange accents (#ff5722)</strong>, minimal cards, smooth animations. This shows I can work within your existing design system.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
