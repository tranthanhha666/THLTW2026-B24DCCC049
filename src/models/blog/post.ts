import type { Tag } from './tag';

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  author: string;
  tags: Tag[];
  status: 'draft' | 'published';
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface PostListItem {
  id: string;
  title: string;
  excerpt: string;
  featuredImage: string;
  author: string;
  tags: Tag[];
  viewCount: number;
  createdAt: string;
  publishedAt?: string;
}

export interface CreatePostPayload {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  tags: string[]; // Tag IDs
  status: 'draft' | 'published';
}

export interface UpdatePostPayload extends Partial<CreatePostPayload> {
  id: string;
}
