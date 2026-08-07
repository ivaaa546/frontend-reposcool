import { Post, PostsResponse, Category, Tag, Admin, FetchMetadataResponse } from '../types';

const API_BASE_URL =
  typeof window !== 'undefined'
    ? '/api/v1'
    : 'http://localhost:3000/api/v1';

async function fetcher<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  // Solo incluir Content-Type si hay un cuerpo en la petición (body)
  // Fastify 5 rechaza peticiones con Content-Type: application/json si el body está vacío
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include', // Para enviar cookies de sesión
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const message = errorData.message || `Error HTTP ${res.status} en ${endpoint}`;
    throw new Error(message);
  }

  return res.json();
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
};
