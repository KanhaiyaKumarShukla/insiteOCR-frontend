import { useEffect, useState } from 'react';
import ImageUploader from './components/ImageUploader';
import ImageGallery from './components/ImageGallery';
import { fetchImages } from './api/imagesApi';

export default function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await fetchImages();
      setImages(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUploaded = (img) => setImages((prev) => [img, ...prev]);
  const handleDeleted = (id) =>
    setImages((prev) => prev.filter((i) => i._id !== id));

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
            i
          </div>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">InsiteOCR</h1>
            <p className="text-xs text-slate-500">Image upload</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <ImageUploader onUploaded={handleUploaded} />

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-800">
              Your uploads
            </h2>
            <span className="text-sm text-slate-500">
              {images.length} {images.length === 1 ? 'image' : 'images'}
            </span>
          </div>
          <ImageGallery
            images={images}
            loading={loading}
            onDeleted={handleDeleted}
          />
        </section>
      </main>

      <footer className="text-center text-xs text-slate-400 py-6">
        Built with React, Vite, Tailwind, Express & MongoDB
      </footer>
    </div>
  );
}
