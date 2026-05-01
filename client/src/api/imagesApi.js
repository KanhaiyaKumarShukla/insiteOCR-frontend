import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const uploadImage = (file, onProgress) => {
  const form = new FormData();
  form.append('image', file);
  return api.post('/images', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onProgress && e.total) {
        onProgress(Math.round((e.loaded * 100) / e.total));
      }
    },
  });
};

export const fetchImages = () => api.get('/images');
export const deleteImage = (id) => api.delete(`/images/${id}`);
