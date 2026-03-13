const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1511499767150-6f32a88e3e0e?auto=format&fit=crop&q=80&w=800';

export const getImageUrl = (path) => {
    if (!path) return FALLBACK_IMAGE;
    if (path.startsWith('http')) return path;

    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
    return `${baseUrl}/storage/${path}`;
};
