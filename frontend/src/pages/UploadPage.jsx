import React, { useState, useRef, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Upload, X, Download, RotateCcw, Loader2, AlertCircle } from 'lucide-react';

// Before/After Comparison Slider component (built-in, no external dep)
function CompareSlider({ original, processed }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - left) / width) * 100));
    setPos(pct);
  }, []);

  const onMouseDown = (e) => { dragging.current = true; updatePos(e.clientX); };
  const onMouseMove = (e) => { if (dragging.current) updatePos(e.clientX); };
  const onMouseUp = () => { dragging.current = false; };
  const onTouchMove = (e) => updatePos(e.touches[0].clientX);

  return (
    <div
      ref={containerRef}
      className="relative select-none overflow-hidden rounded-xl cursor-col-resize w-full"
      style={{ aspectRatio: '16/10' }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
      onTouchStart={(e) => updatePos(e.touches[0].clientX)}
    >
      {/* Processed (bottom) */}
      <img
        src={processed}
        alt="Processed"
        className="absolute inset-0 w-full h-full object-contain"
        style={{ background: 'repeating-conic-gradient(#cbd5e1 0% 25%, white 0% 50%) 0 0/20px 20px' }}
        draggable={false}
      />
      {/* Original (clipped top) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={original} alt="Original" className="w-full h-full object-contain bg-gray-100 dark:bg-gray-800" draggable={false} />
      </div>
      {/* Divider */}
      <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg shadow-black/30" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
          </svg>
        </div>
      </div>
      {/* Labels */}
      <span className="absolute top-3 left-3 bg-black/50 text-white text-xs font-medium px-2.5 py-1 rounded-lg">Original</span>
      <span className="absolute top-3 right-3 bg-violet-500/80 text-white text-xs font-medium px-2.5 py-1 rounded-lg">Removed</span>
    </div>
  );
}

const ALLOWED = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_SIZE = 10 * 1024 * 1024;

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const processFile = (f) => {
    if (!ALLOWED.includes(f.type)) {
      toast.error('Only JPG, PNG, and WEBP images are allowed');
      return;
    }
    if (f.size > MAX_SIZE) {
      toast.error('Image must be under 10MB');
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setError(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) processFile(dropped);
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) processFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await axios.post('/api/images/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data.image);
      toast.success('Background removed!');
    } catch (err) {
      const msg = err.response?.data?.message || 'Processing failed. Try again.';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result?.processedUrl) return;
    const a = document.createElement('a');
    a.href = result.processedUrl;
    a.download = `removed-bg-${result.originalName || 'image'}.png`;
    a.click();
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Remove Background</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Upload an image and get a clean, transparent PNG in seconds.</p>
      </div>

      {!file ? (
        /* Drop zone */
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all ${
            dragOver
              ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/10'
              : 'border-gray-200 dark:border-gray-700 hover:border-violet-400 hover:bg-gray-50 dark:hover:bg-gray-900/50'
          }`}
        >
          <input ref={inputRef} type="file" accept=".jpg,.jpeg,.png,.webp" className="hidden" onChange={handleFileChange} />
          <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-violet-500" />
          </div>
          <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Drag & drop or click to upload</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">JPG, PNG, WEBP · max 10MB</p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Image display */}
          {result ? (
            <CompareSlider original={preview} processed={result.processedUrl} />
          ) : (
            <div className="rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center" style={{ aspectRatio: '16/10' }}>
              <img src={preview} alt="Preview" className="max-h-full max-w-full object-contain" />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* File info */}
          <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-3">
            <div className="w-8 h-8 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
              <Upload className="w-4 h-4 text-violet-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{file.name}</p>
              <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(0)} KB</p>
            </div>
            <button onClick={reset} className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            {!result ? (
              <button
                onClick={handleUpload}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 bg-violet-500 hover:bg-violet-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-all shadow-md shadow-violet-500/30 text-sm"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
                ) : (
                  <><Upload className="w-4 h-4" /> Remove Background</>
                )}
              </button>
            ) : (
              <button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-all shadow-md shadow-green-500/30 text-sm"
              >
                <Download className="w-4 h-4" /> Download PNG
              </button>
            )}
            <button
              onClick={reset}
              className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 font-medium px-5 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm"
            >
              <RotateCcw className="w-4 h-4" /> New
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
