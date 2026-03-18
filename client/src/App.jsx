import React, { useState } from 'react';
import { analyzeCampaign } from './api';
import UploadSection from './components/UploadSection';
import Dashboard from './pages/Dashboard';
import { BarChart3 } from 'lucide-react';

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleRunAnalysis = async () => {
    setLoading(true);
    try {
      const data = await analyzeCampaign(file);
      setResult(data);
    } catch (err) {
      alert("Error processing file. Ensure your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans">
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-16">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl text-white">
            <BarChart3 size={24} />
          </div>
          <h1 className="text-2xl font-black text-slate-900">Campaign <span className="text-blue-600">Navigator</span></h1>
        </div>
        <div className="hidden md:block text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase">
          AI Agent Intern Project v1.0
        </div>
      </header>

      <main>
        {!result ? (
          <UploadSection
            file={file}
            setFile={setFile}
            onUpload={handleRunAnalysis}
            loading={loading}
          />
        ) : (
          <Dashboard result={result} onReset={() => setResult(null)} />
        )}
      </main>
    </div>
  );
}

export default App;