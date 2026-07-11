import React, { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, X, Download } from 'lucide-react';
import { generateSampleCSV } from '../utils/sampleData';

export default function UploadCard({ onUploadSuccess, onClose }) {
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, uploading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.name.endsWith('.csv')) {
        setFile(droppedFile);
        setStatus('idle');
      } else {
        showError('Please upload a valid CSV file.');
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setStatus('idle');
    }
  };

  const showError = (msg) => {
    setErrorMessage(msg);
    setStatus('error');
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setStatus('uploading');
    const formData = new FormData();
    formData.append('file', file);

    try {
      // Send request to Vite proxy /api/upload -> forwards to FastAPI http://localhost:8000/upload
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed with status ${response.status}`);
      }

      const result = await response.json();
      setStatus('success');
      
      // Delay success action slightly for smooth UX
      setTimeout(() => {
        onUploadSuccess(result);
        if (onClose) onClose();
      }, 1500);

    } catch (err) {
      console.error(err);
      showError(err.message || 'Server error. Please check if backend is running on port 8000.');
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl relative border border-white/5 overflow-hidden">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-all"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="relative">
        <h2 className="text-lg font-bold text-white tracking-tight">Upload Transaction CSV</h2>
        <p className="text-xs text-gray-400 mt-1 font-light max-w-xl">
          Upload your bank or UPI transaction history to generate AI-powered financial insights, predictions, and anomaly reports.
        </p>

        {/* Drag and Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          className={`mt-6 border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
            isDragOver
              ? 'border-purple-500 bg-purple-500/5 scale-[0.99]'
              : 'border-white/10 hover:border-purple-500/30 hover:bg-slate-900/40'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv"
            className="hidden"
          />

          {status === 'success' ? (
            <div className="flex flex-col items-center text-center animate-bounce">
              <div className="h-12 w-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold text-white">✔ {file.name} uploaded successfully</p>
              <p className="text-[10px] text-gray-400 mt-1">Analyzing transactions...</p>
            </div>
          ) : status === 'uploading' ? (
            <div className="flex flex-col items-center text-center">
              <div className="h-10 w-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-xs font-medium text-white">Uploading & Analyzing...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-purple-600/20 to-blue-600/20 flex items-center justify-center text-purple-400 mb-3 border border-purple-500/10">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold text-white">
                {file ? file.name : 'Drag & drop your CSV file here, or click to browse'}
              </p>
              <p className="text-[10px] text-gray-500 mt-1">Supports standard CSV transaction exports</p>
            </div>
          )}
        </div>

        {/* Buttons / Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-5">
          {/* Sample Download */}
          <button
            type="button"
            onClick={generateSampleCSV}
            className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 font-medium py-1.5 transition-all"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Sample CSV</span>
          </button>

          <div className="flex items-center gap-3 self-stretch sm:self-auto justify-end">
            {file && status !== 'uploading' && status !== 'success' && (
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-xs text-gray-400 hover:text-white px-4 py-2 rounded-xl transition-all"
              >
                Clear Selection
              </button>
            )}

            <button
              onClick={handleAnalyze}
              disabled={!file || status === 'uploading' || status === 'success'}
              className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all duration-300 flex items-center gap-2 ${
                file && status !== 'uploading' && status !== 'success'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 hover:scale-103 active:scale-97 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-slate-900 border border-white/5 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span>Analyze Transactions</span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {status === 'error' && (
          <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-2.5 text-rose-400 text-xs animate-shake">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <div>
              <h4 className="font-semibold leading-none">Analysis Failed</h4>
              <p className="mt-1 font-light leading-relaxed">{errorMessage}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
