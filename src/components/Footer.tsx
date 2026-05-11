import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-synphony-dark border-t border-synphony-gray mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-white">synphony</span>
              <span className="text-synphony-orange">QV™</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Trust your synthetic robotics data. Validate augmentation quality before training.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors text-sm">
                About
              </Link>
              <Link to="/tutorial" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Tutorial
              </Link>
              <Link to="/examples" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Examples
              </Link>
              <Link to="/analyzer" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Try Analyzer
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Built For</h4>
            <p className="text-gray-400 text-sm">
              Synphony Job Application Demo
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Matching tech stack: React + TypeScript
            </p>
          </div>
        </div>

        <div className="border-t border-synphony-gray mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Synphony Quality Validator. Demo Application.</p>
        </div>
      </div>
    </footer>
  );
}
