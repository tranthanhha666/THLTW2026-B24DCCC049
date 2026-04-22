import { request } from 'umi';
import type { Tag, CreateTagPayload, UpdateTagPayload } from '@/models/blog';

const API_BASE = '/api/blog/tags';

interface TagListResponse {
  items: Tag[];
  total: number;
}

export async function getTagsList(): Promise<TagListResponse> {
  return request(`${API_BASE}`, {
    method: 'GET',
  });
}

export async function getTagById(id: string): Promise<Tag> {
  return request(`${API_BASE}/${id}`, {
    method: 'GET',
  });
}

export async function createTag(payload: CreateTagPayload): Promise<Tag> {
  return request(`${API_BASE}`, {
    method: 'POST',
    data: payload,
  });
}

export async function updateTag(payload: UpdateTagPayload): Promise<Tag> {
  return request(`${API_BASE}/${payload.id}`, {
    method: 'PUT',
    data: payload,
  });
}

export async function deleteTag(id: string): Promise<void> {
  return request(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
}
