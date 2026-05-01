import { deleteImage } from '../api/imagesApi';
import { formatBytes } from '../utils/format';

export default function ImageGallery({ images, loading, onDeleted }) {
  const handleDelete = async (id) => {
    if (!confirm('Delete this image?')) return;
    try {
      await deleteImage(id);
      onDeleted?.(id);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete');
    }
  };

  if (loading) {
    return (
      <div className="text-center text-slate-500 py-12">Loading images…</div>
    );
  }

  if (!images.length) {
    return (
      <div className="text-center text-slate-500 py-12 border-2 border-dashed border-slate-200 rounded-2xl">
        No images yet — upload your first one above.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {images.map((img) => (
        <div
          key={img._id}
          className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
        >
          <div className="aspect-video bg-slate-100 overflow-hidden">
            <img
              src={img.url}
              alt={img.originalName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-3">
            <p
              className="text-sm font-medium text-slate-800 truncate"
              title={img.originalName}
            >
              {img.originalName}
            </p>
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs text-slate-500">
                {formatBytes(img.size)}
              </span>
              <button
                onClick={() => handleDelete(img._id)}
                className="text-xs text-red-600 hover:text-red-800 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
