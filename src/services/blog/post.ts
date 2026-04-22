import { request } from 'umi';
import type { Post, PostListItem, CreatePostPayload, UpdatePostPayload } from '@/models/blog';

const API_BASE = '/api/blog/posts';

interface PostListResponse {
  items: PostListItem[];
  total: number;
  page: number;
  pageSize: number;
}

interface PostListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  tag?: string;
  status?: string;
}

export async function getPostsList(params?: PostListParams): Promise<PostListResponse> {
  return request(`${API_BASE}`, {
    method: 'GET',
    params: {
      page: params?.page || 1,
      pageSize: params?.pageSize || 9,
      ...params,
    },
  });
}

export async function getPostById(id: string): Promise<Post> {
  return request(`${API_BASE}/${id}`, {
    method: 'GET',
  });
}

export async function getPostBySlug(slug: string): Promise<Post> {
  return request(`${API_BASE}/slug/${slug}`, {
    method: 'GET',
  });
}

export async function createPost(payload: CreatePostPayload): Promise<Post> {
  return request(`${API_BASE}`, {
    method: 'POST',
    data: payload,
  });
}

export async function updatePost(payload: UpdatePostPayload): Promise<Post> {
  return request(`${API_BASE}/${payload.id}`, {
    method: 'PUT',
    data: payload,
  });
}

export async function deletePost(id: string): Promise<void> {
  return request(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
}

export async function incrementViewCount(id: string): Promise<{ viewCount: number }> {
  return request(`${API_BASE}/${id}/views`, {
    method: 'POST',
  });
}
