import { request } from 'umi';
import type { Author } from '@/models/blog';

const API_BASE = '/api/blog/author';

export async function getAuthorInfo(): Promise<Author> {
  return request(`${API_BASE}`, {
    method: 'GET',
  });
}

export async function updateAuthorInfo(payload: Partial<Author>): Promise<Author> {
  return request(`${API_BASE}`, {
    method: 'PUT',
    data: payload,
  });
}
