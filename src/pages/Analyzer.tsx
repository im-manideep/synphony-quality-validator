import { useState } from 'react';
import { Upload, Play, Download, AlertCircle, CheckCircle, Info } from 'lucide-react';

export default function Analyzer() {
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [uploadedOriginal, setUploadedOriginal] = useState(false);
  const [uploadedAugmented, setUploadedAugmented] = useState(false);

  const runAnalysis = () => {
    if (!uploadedOriginal || !uploadedAugmented) {
      alert('Please upload both videos first!');
      return;
    }

    setAnalyzing(true);
    // Simulate analysis with realistic timing
    setTimeout(() => {
      setResults({
        overallScore: 94,
        motion: 96,
        lighting: 78,
        physics: 94,
        artifacts: 2,
        issues: [
          { timestamp: '0:23-0:45', type: 'Lighting', severity: 'Minor', description: 'Shadow angle inconsistency detected' },
          { timestamp: '1:02', type: 'Lighting', severity: 'Minor', description: 'Slight gradient mismatch in background' }
        ],
        recommendation: "Safe to use for training. Minor lighting adjustments detected but do not affect robot motion tracking. Rain droplet rendering is excellent. Physics simulation accurate.",
        trainingReady: true
      });
      setAnalyzing(false);
    }, 2500);
  };

  const handleFileUpload = (type: 'original' | 'augmented') => {
    if (type === 'original') {
      setUploadedOriginal(true);
    } else {
      setUploadedAugmented(true);
    }
  };

  return (
    <div className="bg-synphony-darker min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="section-title mb-4">Quality Analyzer</h1>
          <p className="text-gray-400 text-lg">
            Upload your original and augmented robotics videos to validate data quality
          </p>
        </div>

        {/* Upload Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Original Video */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Original Video
              <span className="text-sm font-normal text-gray-400">(Required)</span>
            </h3>
            <div 
              onClick={() => !uploadedOriginal && handleFileUpload('original')}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer ${
                uploadedOriginal 
                  ? 'border-green-500 bg-green-900/10' 
                  : 'border-synphony-gray-light hover:border-synphony-orange bg-synphony-darker'
              }`}
            >
              {uploadedOriginal ? (
                <>
                  <CheckCircle className="mx-auto mb-4 text-green-500" size={48} />
                  <p className="text-green-400 font-medium">✓ tomato_harvest_sunny.mp4</p>
                  <p className="text-sm text-gray-400 mt-2">30 seconds • 1920x1080 • 24 FPS</p>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setUploadedOriginal(false); }}
                    className="text-sm text-synphony-orange mt-3 hover:underline"
                  >
                    Replace file
                  </button>
                </>
              ) : (
                <>
                  <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                  <p className="text-gray-300 mb-2">Drop video or click to upload</p>
                  <p className="text-sm text-gray-500">MP4, MOV, WebM • Up to 100MB</p>
                </>
              )}
            </div>
          </div>

          {/* Augmented Video */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Augmented Video
              <span className="text-sm font-normal text-gray-400">(Required)</span>
            </h3>
            <div 
              onClick={() => !uploadedAugmented && handleFileUpload('augmented')}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer ${
                uploadedAugmented 
                  ? 'border-synphony-orange bg-synphony-orange/5' 
                  : 'border-synphony-gray-light hover:border-synphony-orange bg-synphony-darker'
              }`}
            >
              {uploadedAugmented ? (
                <>
                  <CheckCircle className="mx-auto mb-4 text-synphony-orange" size={48} />
                  <p className="text-synphony-orange font-medium">✓ tomato_harvest_rainy.mp4</p>
                  <p className="text-sm text-gray-400 mt-2">30 seconds • 1920x1080 • 24 FPS</p>
                  <p className="text-sm text-gray-500 mt-1">Augmented by Forte Engine™</p>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setUploadedAugmented(false); }}
                    className="text-sm text-synphony-orange mt-3 hover:underline"
                  >
                    Replace file
                  </button>
                </>
              ) : (
                <>
                  <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                  <p className="text-gray-300 mb-2">Drop video or click to upload</p>
                  <p className="text-sm text-gray-500">MP4, MOV, WebM • Up to 100MB</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Info Banner */}
        {(uploadedOriginal || uploadedAugmented) && !results && (
          <div className="bg-synphony-gray border border-synphony-orange/30 rounded-lg p-4 mb-8 flex items-start gap-3">
            <Info className="text-synphony-orange flex-shrink-0 mt-0.5" size={20} />
            <div className="text-sm">
              <p className="text-gray-300">
                <strong>Pro Tip:</strong> For best results, ensure both videos are the same duration and recorded from similar angles. 
                Our AI will analyze motion consistency, lighting quality, physics realism, and detect any visual artifacts.
              </p>
            </div>
          </div>
        )}

        {/* Analyze Button */}
        <div className="text-center mb-8">
          <button 
            onClick={runAnalysis}
            disabled={analyzing || !uploadedOriginal || !uploadedAugmented}
            className={`btn-primary inline-flex items-center gap-2 text-lg px-8 py-4 ${
              (!uploadedOriginal || !uploadedAugmented) ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {analyzing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Analyzing Videos...
              </>
            ) : (
              <>
                <Play size={20} />
                Run Quality Analysis
              </>
            )}
          </button>
          {!uploadedOriginal || !uploadedAugmented && (
            <p className="text-gray-500 text-sm mt-2">Upload both videos to begin analysis</p>
          )}
        </div>

        {/* Results */}
        {results && (
          <div className="space-y-6 animate-fadeIn">
            {/* Overall Score Card */}
            <div className="card bg-synphony-gray border-2 border-synphony-orange/50">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-gray-400 mb-2 text-sm uppercase tracking-wide">Overall Quality Score</p>
                  <p className="text-6xl font-bold text-synphony-orange">{results.overallScore}<span className="text-3xl text-gray-400">/100</span></p>
                </div>
                <div className={`px-6 py-3 rounded-lg text-lg font-semibold ${
                  results.overallScore >= 90 ? 'bg-green-900/30 text-green-300 border-2 border-green-500' :
                  results.overallScore >= 70 ? 'bg-yellow-900/30 text-yellow-300 border-2 border-yellow-500' :
                  'bg-red-900/30 text-red-300 border-2 border-red-500'
                }`}>
                  {results.overallScore >= 90 ? '✓ Excellent Quality' :
                   results.overallScore >= 70 ? '⚠ Good Quality' : 
                   '✗ Needs Improvement'}
                </div>
              </div>
            </div>

            {/* Detailed Metrics */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="card bg-synphony-darker">
                <p className="text-gray-400 mb-2 text-sm">Motion Consistency</p>
                <div className="flex items-end justify-between mb-3">
                  <p className="text-4xl font-bold">{results.motion}<span className="text-xl text-gray-500">/100</span></p>
                  <span className="text-green-400 font-medium">✓ Excellent</span>
                </div>
                <div className="w-full bg-synphony-gray rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: `${results.motion}%`}}></div>
                </div>
                <p className="text-gray-500 text-xs mt-2">Robot movements perfectly preserved</p>
              </div>

              <div className="card bg-synphony-darker">
                <p className="text-gray-400 mb-2 text-sm">Lighting Quality</p>
                <div className="flex items-end justify-between mb-3">
                  <p className="text-4xl font-bold">{results.lighting}<span className="text-xl text-gray-500">/100</span></p>
                  <span className="text-yellow-400 font-medium">⚠ Minor Issues</span>
                </div>
                <div className="w-full bg-synphony-gray rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{width: `${results.lighting}%`}}></div>
                </div>
                <p className="text-gray-500 text-xs mt-2">2 shadow inconsistencies detected</p>
              </div>

              <div className="card bg-synphony-darker">
                <p className="text-gray-400 mb-2 text-sm">Physics Realism</p>
                <div className="flex items-end justify-between mb-3">
                  <p className="text-4xl font-bold">{results.physics}<span className="text-xl text-gray-500">/100</span></p>
                  <span className="text-green-400 font-medium">✓ Excellent</span>
                </div>
                <div className="w-full bg-synphony-gray rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: `${results.physics}%`}}></div>
                </div>
                <p className="text-gray-500 text-xs mt-2">Rain physics accurately simulated</p>
              </div>
            </div>

            {/* Issues Detected */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="text-yellow-400" size={24} />
                Issues Detected ({results.issues.length})
              </h3>
              <div className="space-y-3">
                {results.issues.map((issue: any, idx: number) => (
                  <div key={idx} className="bg-synphony-darker rounded-lg p-4 flex items-start gap-3">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      issue.severity === 'Minor' ? 'bg-yellow-900/30 text-yellow-300' : 'bg-red-900/30 text-red-300'
                    }`}>
                      {issue.severity}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-white mb-1">{issue.type} • {issue.timestamp}</p>
                      <p className="text-gray-400 text-sm">{issue.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendation */}
            <div className={`card border-2 ${
              results.trainingReady ? 'border-green-500/50 bg-green-900/10' : 'border-yellow-500/50 bg-yellow-900/10'
            }`}>
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                {results.trainingReady ? <CheckCircle className="text-green-400" size={24} /> : <AlertCircle className="text-yellow-400" size={24} />}
                Final Recommendation
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">{results.recommendation}</p>
              <div className={`inline-block px-4 py-2 rounded-lg font-semibold ${
                results.trainingReady ? 'bg-green-900/30 text-green-300' : 'bg-yellow-900/30 text-yellow-300'
              }`}>
                {results.trainingReady ? '✓ Approved for Training' : '⚠ Review Recommended'}
              </div>
            </div>

            {/* Export */}
            <div className="text-center">
              <button className="btn-secondary inline-flex items-center gap-2">
                <Download size={20} />
                Export Full Report (PDF)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
