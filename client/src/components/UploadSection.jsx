import React from 'react';
import { Upload, FileText, X } from 'lucide-react';

const UploadSection = ({ file, setFile, onUpload, loading }) => {
    return (
        <div className="w-full max-w-2xl mx-auto p-12 bg-white border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center transition-all hover:border-blue-400">
            <div className="bg-blue-50 p-4 rounded-full mb-4">
                <Upload className="text-blue-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Analyze Ad Data</h2>
            <p className="text-slate-500 mb-8 text-center">Upload your campaign CSV to get AI "Stop/Scale" insights.</p>

            {!file ? (
                <label className="cursor-pointer group">
                    <div className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold group-hover:bg-slate-800 transition-colors">
                        Select CSV File
                    </div>
                    <input
                        type="file"
                        accept=".csv"
                        className="hidden"
                        onChange={(e) => setFile(e.target.files[0])}
                    />
                </label>
            ) : (
                <div className="flex flex-col items-center w-full">
                    <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl mb-6 w-full border border-slate-100">
                        <FileText className="text-blue-600" />
                        <span className="flex-1 font-medium truncate">{file.name}</span>
                        <button onClick={() => setFile(null)} className="text-slate-400 hover:text-red-500">
                            <X size={20} />
                        </button>
                    </div>
                    <button
                        onClick={onUpload}
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 flex justify-center items-center gap-2"
                    >
                        {loading ? "AI is Thinking..." : "Run AI Navigator"}
                    </button>
                </div>
            )}
        </div>
    );
};

export default UploadSection;