import { Upload, Play, FileText, Download, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Tutorial() {
  return (
    <div className="bg-synphony-darker min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title text-center mb-8">Tutorial</h1>
        <p className="text-center text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Learn how to validate your Synphony-augmented robotics data in 3 simple steps
        </p>

        {/* Step 1 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-synphony-orange rounded-full flex items-center justify-center text-xl font-bold">
              1
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Upload Your Videos</h2>
              <p className="text-gray-400">
                Start by uploading both your original robotics video and the Synphony-augmented version.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="bg-synphony-darker rounded-lg p-6 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <Upload className="text-synphony-orange" size={24} />
                <h3 className="font-semibold">File Requirements:</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={16} />
                  <span><strong className="text-white">Format:</strong> MP4, MOV, or WebM</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={16} />
                  <span><strong className="text-white">Size:</strong> Up to 100MB per file</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={16} />
                  <span><strong className="text-white">Resolution:</strong> Minimum 720p recommended</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={16} />
                  <span><strong className="text-white">Duration:</strong> 5-60 seconds works best</span>
                </li>
              </ul>
            </div>

            <div className="bg-synphony-darker rounded-lg p-6">
              <h3 className="font-semibold mb-3">💡 Pro Tips:</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• Upload videos from the same camera angle for accurate comparison</li>
                <li>• Ensure both videos are the same duration</li>
                <li>• Higher resolution provides more accurate analysis</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-synphony-orange rounded-full flex items-center justify-center text-xl font-bold">
              2
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Run the Analysis</h2>
              <p className="text-gray-400">
                Our AI engine compares the videos across multiple quality dimensions.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="bg-synphony-darker rounded-lg p-6 mb-4">
              <div className="flex items-center gap-3 mb-4">
                <Play className="text-synphony-orange" size={24} />
                <h3 className="font-semibold">What We Analyze:</h3>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-2 border-synphony-orange pl-4">
                  <h4 className="font-semibold text-white mb-1">Motion Consistency (Score: 0-100)</h4>
                  <p className="text-gray-400 text-sm">
                    Validates robot movements match physics across augmented scenarios. Detects impossible trajectories.
                  </p>
                </div>

                <div className="border-l-2 border-synphony-orange pl-4">
                  <h4 className="font-semibold text-white mb-1">Lighting Quality (Score: 0-100)</h4>
                  <p className="text-gray-400 text-sm">
                    Checks for shadow inconsistencies, gradient mismatches, and lighting artifacts.
                  </p>
                </div>

                <div className="border-l-2 border-synphony-orange pl-4">
                  <h4 className="font-semibold text-white mb-1">Physics Realism (Score: 0-100)</h4>
                  <p className="text-gray-400 text-sm">
                    Verifies gravity, collision detection, and environmental interactions are realistic.
                  </p>
                </div>

                <div className="border-l-2 border-synphony-orange pl-4">
                  <h4 className="font-semibold text-white mb-1">Artifact Detection (Count)</h4>
                  <p className="text-gray-400 text-sm">
                    Identifies visual glitches, render errors, and AI-generation artifacts.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-synphony-gray-light rounded-lg p-4 border border-synphony-orange/30">
              <p className="text-sm text-gray-400">
                <strong className="text-white">Analysis time:</strong> Typically 2-5 seconds depending on video length
              </p>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-synphony-orange rounded-full flex items-center justify-center text-xl font-bold">
              3
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Review Results & Report</h2>
              <p className="text-gray-400">
                Get detailed quality scores and actionable recommendations.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="bg-synphony-darker rounded-lg p-6 mb-4">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="text-synphony-orange" size={24} />
                <h3 className="font-semibold">Understanding Your Report:</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-white mb-2">Overall Quality Score</h4>
                  <p className="text-gray-400 text-sm mb-2">
                    Weighted average of all metrics. Use this as your go/no-go decision point.
                  </p>
                  <div className="flex gap-4 text-sm">
                    <span className="text-green-400">• 90-100: Excellent (safe to train)</span>
                    <span className="text-yellow-400">• 70-89: Good (minor fixes recommended)</span>
                    <span className="text-red-400">• Below 70: Needs improvement</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-2">Detailed Breakdown</h4>
                  <p className="text-gray-400 text-sm">
                    Individual scores for motion, lighting, and physics help you understand exactly what needs fixing.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-2">Issue Timestamps</h4>
                  <p className="text-gray-400 text-sm">
                    We pinpoint exact moments where problems occur (e.g., "Shadow inconsistency at 0:23-0:45").
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-synphony-darker rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Download className="text-synphony-orange" size={24} />
                <h3 className="font-semibold">Export Options:</h3>
              </div>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• Download full report as PDF for documentation</li>
                <li>• Share results with your team via email</li>
                <li>• Export raw JSON data for integration with your pipeline</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="card text-center bg-synphony-gray border border-synphony-orange/30">
          <h3 className="text-2xl font-bold mb-4">Ready to Try It?</h3>
          <p className="text-gray-400 mb-6">
            See the analyzer in action with real robotics data examples
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/analyzer" className="btn-primary inline-flex items-center justify-center gap-2">
              Open Analyzer
            </Link>
            <Link to="/examples" className="btn-secondary inline-flex items-center justify-center">
              View Examples
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
