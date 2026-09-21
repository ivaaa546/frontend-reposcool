import { Post, PostsResponse, Category, Tag, Admin, FetchMetadataResponse, SuggestCategoryResponse, ParaphraseResponse } from '../types';

const getApiBaseUrl = () => {
  if (typeof window !== 'undefined') {
    return '/api/v1';
  }
  const rawUrl =
    process.env.BACKEND_INTERNAL_URL ||
    (process.env.NEXT_PUBLIC_API_URL?.startsWith('http') ? process.env.NEXT_PUBLIC_API_URL : null) ||
    'http://localhost:3000';
  const cleanUrl = rawUrl.replace(/\/api\/v1\/?$/, '').replace(/\/$/, '');
  return `${cleanUrl}/api/v1`;
};

const API_BASE_URL = getApiBaseUrl();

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
      if (!(endpoint === '/auth/me' && res.status === 401)) {
        console.warn(`⚠️ Error HTTP ${res.status} en [${options.method || 'GET'} ${endpoint}]:`, errorData);
      }
      throw new Error(message);
    }

    return await res.json();
  } catch (err: any) {
    if (err.name === 'TypeError' || (err.message && err.message.toLowerCase().includes('fetch'))) {
      console.warn(`⚠️ Error de conexión con el backend en ${endpoint}. Verifica que el servidor de backend (http://localhost:3000) esté encendido.`);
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

  paraphraseText: async (text: string): Promise<ParaphraseResponse> => {
    try {
      return await fetcher<ParaphraseResponse>('/ai/paraphrase', {
        method: 'POST',
        body: JSON.stringify({ text }),
      });
    } catch (err: any) {
      console.warn('⚠️ Error parafraseando texto con IA:', err?.message || err);
      return {
        paraphrasedText: text,
      };
    }
  },
};
