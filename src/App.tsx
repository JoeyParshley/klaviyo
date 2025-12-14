import React from 'react';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Klaviyo Design System POC
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Building step by step with GitHub Issues
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-xl font-semibold mb-4">Welcome!</h2>
          <p className="text-gray-600 mb-4">
            This project is being built incrementally using GitHub Issues as a roadmap.
          </p>
          <p className="text-gray-600">
            Check the <code className="bg-gray-100 px-2 py-1 rounded">GITHUB_ISSUES.md</code> file 
            to see the planned features and start working through them one by one.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
