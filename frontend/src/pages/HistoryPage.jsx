import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Download, Trash2, ImageIcon, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

const statusBadge = {
  completed: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  failed: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  processing: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
};

export default function HistoryPage() {
  const [images, setImages] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const fetchHistory = async (page = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/images/history?page=${page}&limit=9`);
      setImages(res.data.images);
      setPagination(res.data.pagination);
    } catch (e) {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHistory(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this image?')) return;
    setDeleting(id);
    try {
      await axios.delete(`/api/images/${id}`);
      toast.success('Image deleted');
      fetchHistory(pagination.page);
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleting(null);
    }
  };

  const handleDownload = (url, name) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `removed-bg-${name}`;
    a.click();
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-64">
      <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">History</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">{pagination.total} image{pagination.total !== 1 ? 's' : ''} processed</p>
        </div>
      </div>

      {images.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
          <ImageIcon className="w-12 h-12 text-gray-200 dark:text-gray-700 mx-auto mb-4" />
          <p className="font-medium text-gray-900 dark:text-white mb-1">No images yet</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Upload your first image to get started.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map(img => (
              <div key={img._id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden group">
                {/* Images side by side */}
                <div className="grid grid-cols-2 divide-x divide-gray-100 dark:divide-gray-800">
                  <div className="aspect-square bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <img src={img.originalUrl} alt="Original" className="w-full h-full object-cover" />
                  </div>
                  <div className="aspect-square overflow-hidden" style={{ background: 'repeating-conic-gradient(#e5e7eb 0% 25%, white 0% 50%) 0 0/12px 12px' }}>
                    {img.processedUrl ? (
                      <img src={img.processedUrl} alt="Processed" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-xs text-gray-400">
                          {img.status === 'failed' ? 'Failed' : '...'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate mb-1">{img.originalName}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusBadge[img.status]}`}>
                      {img.status}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(img.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {img.processedUrl && (
                      <button
                        onClick={() => handleDownload(img.processedUrl, img.originalName)}
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 py-2 rounded-lg hover:bg-violet-100 dark:hover:bg-violet-900/40 transition-all"
                      >
                        <Download className="w-3.5 h-3.5" /> Download
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(img._id)}
                      disabled={deleting === img._id}
                      className="flex items-center justify-center p-2 rounded-lg text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-all"
                    >
                      {deleting === img._id
                        ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        : <Trash2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                disabled={pagination.page === 1}
                onClick={() => fetchHistory(pagination.page - 1)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm text-gray-600 dark:text-gray-400 px-3">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                disabled={pagination.page === pagination.pages}
                onClick={() => fetchHistory(pagination.page + 1)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
