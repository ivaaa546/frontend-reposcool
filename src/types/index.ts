export interface Category {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
}

export type PostStatus = 'active' | 'archived';
export type ImageOption = 'custom' | 'generic' | 'none';

export interface Post {
  id: string;
  title: string;
  slug: string;
  description: string;
  url: string;
  sourceUrl?: string | null;
  author: string;
  language: string;
  status: PostStatus;
  imageOption: ImageOption;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  categories: Category[];
  tags: Tag[];
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Admin {
  id: string;
  email: string;
}

export interface FetchMetadataResponse {
  url: string;
  sourceUrl?: string;
  title?: string;
  description?: string;
  originalText?: string;
  imageUrl?: string;
  author?: string;
}

export interface SuggestCategoryResponse {
  suggestedCategoryId: string | null;
  suggestedCategoryName: string | null;
  suggestedNewCategoryName?: string | null;
  confidence: number;
  reasoning: string;
}

export interface ParaphraseResponse {
  paraphrasedText: string;
}

