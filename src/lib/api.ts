import { Post, PostsResponse, Category, Tag, Admin, FetchMetadataResponse, SuggestCategoryResponse, GenerateImageResponse } from '../types';

const API_BASE_URL =
  typeof window !== 'undefined'
    ? '/api/v1'
    : 'http://localhost:3000/api/v1';

async function fetcher<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  // Solo incluir Content-Type si hay un cuerpo en la petición (body)
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: 'include', // Para enviar cookies de sesión
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      const message = errorData.message || `Error HTTP ${res.status} en ${endpoint}`;
      console.error(`❌ Error HTTP ${res.status} en [${options.method || 'GET'} ${endpoint}]:`, errorData);
      throw new Error(message);
    }

    return await res.json();
  } catch (err: any) {
    if (err.name === 'TypeError' || (err.message && err.message.toLowerCase().includes('fetch'))) {
      console.error(`❌ Error de conexión con el backend en ${endpoint}. Verifica que el servidor de backend (http://localhost:3000) esté encendido.`);
    }
    throw err;
  }
}

export const api = {
  // --- PÚBLICO ---
  getPublicPosts: (params?: { q?: string; category?: string; tag?: string; page?: number; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.q) query.set('q', params.q);
    if (params?.category) query.set('category', params.category);
    if (params?.tag) query.set('tag', params.tag);
    if (params?.page) query.set('page', params.page.toString());
    if (params?.limit) query.set('limit', params.limit.toString());

    const queryString = query.toString() ? `?${query.toString()}` : '';
    return fetcher<PostsResponse>(`/posts${queryString}`);
  },

  getPublicPostBySlug: (slug: string) => {
    return fetcher<{ post: Post }>(`/posts/${slug}`);
  },

  getCategories: () => {
    return fetcher<{ categories: Category[] }>('/categories');
  },

  getTags: () => {
    return fetcher<{ tags: Tag[] }>('/tags');
  },

  // --- AUTH ---
  login: (credentials: { email: string; password: string }) => {
    return fetcher<{ message: string; admin: Admin; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  logout: () => {
    return fetcher<{ message: string }>('/auth/logout', { method: 'POST' });
  },

  getMe: async () => {
    try {
      return await fetcher<{ admin: Admin }>('/auth/me');
    } catch {
      return null;
    }
  },

  // --- ADMIN POSTS ---
  getAdminPosts: (params?: { q?: string; category?: string; tag?: string; page?: number; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.q) query.set('q', params.q);
    if (params?.category) query.set('category', params.category);
    if (params?.tag) query.set('tag', params.tag);
    if (params?.page) query.set('page', params.page.toString());
    if (params?.limit) query.set('limit', params.limit.toString());

    const queryString = query.toString() ? `?${query.toString()}` : '';
    return fetcher<PostsResponse>(`/admin/posts${queryString}`);
  },

  createPost: (postData: Partial<Post> & { categoryIds: string[]; tagIds?: string[] }) => {
    return fetcher<{ post: Post }>('/admin/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  },

  updatePost: (id: string, postData: Partial<Post> & { categoryIds?: string[]; tagIds?: string[] }) => {
    return fetcher<{ post: Post }>(`/admin/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(postData),
    });
  },

  toggleArchivePost: (id: string) => {
    return fetcher<{ post: Post }>(`/admin/posts/${id}/archive`, {
      method: 'PATCH',
    });
  },

  deletePost: (id: string) => {
    return fetcher<{ message: string }>(`/admin/posts/${id}`, {
      method: 'DELETE',
    });
  },

  fetchMetadata: (url: string) => {
    return fetcher<FetchMetadataResponse>('/admin/metadata/fetch', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  },

  // --- ADMIN TAXONOMY ---
  createCategory: (data: { name: string; slug?: string }) => {
    return fetcher<{ category: Category }>('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateCategory: (id: string, data: { name?: string; slug?: string }) => {
    return fetcher<{ category: Category }>(`/admin/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deleteCategory: (id: string) => {
    return fetcher<{ message: string }>(`/admin/categories/${id}`, {
      method: 'DELETE',
    });
  },

  createTag: (data: { name: string; slug?: string }) => {
    return fetcher<{ tag: Tag }>('/admin/tags', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateTag: (id: string, data: { name?: string; slug?: string }) => {
    return fetcher<{ tag: Tag }>(`/admin/tags/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deleteTag: (id: string) => {
    return fetcher<{ message: string }>(`/admin/tags/${id}`, {
      method: 'DELETE',
    });
  },

  // --- AI ASISTENTE ---
  suggestCategory: async (description: string): Promise<SuggestCategoryResponse> => {
    try {
      return await fetcher<SuggestCategoryResponse>('/ai/suggest-category', {
        method: 'POST',
        body: JSON.stringify({ description }),
      });
    } catch (err: any) {
      console.warn('⚠️ Error consultando sugerencia de categoría:', err?.message || err);
      return {
        suggestedCategoryId: null,
        suggestedCategoryName: null,
        suggestedNewCategoryName: null,
        confidence: 0,
        reasoning: err?.message || 'No se pudo obtener la sugerencia por IA.',
      };
    }
  },

  generateImage: async (description: string): Promise<GenerateImageResponse> => {
    try {
      return await fetcher<GenerateImageResponse>('/ai/generate-image', {
        method: 'POST',
        body: JSON.stringify({ description }),
      });
    } catch (err: any) {
      console.warn('⚠️ Error generando imagen por IA:', err?.message || err);
      const defaultSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#818cf8"/></linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#bg)"/>
  <circle cx="400" cy="225" r="120" fill="url(#accent)" opacity="0.15"/>
  <rect x="250" y="145" width="300" height="160" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <path d="M 340 225 L 460 225 M 400 165 L 400 285" stroke="url(#accent)" stroke-width="8" stroke-linecap="round"/>
</svg>`;
      const base64Svg = typeof window !== 'undefined' ? btoa(defaultSvg) : Buffer.from(defaultSvg).toString('base64');
      return {
        imageUrl: `data:image/svg+xml;base64,${base64Svg}`,
        mimeType: 'image/svg+xml',
      };
    }
  },
};

