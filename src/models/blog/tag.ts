export interface Tag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  postCount?: number;
  createdAt?: string;
}

export interface CreateTagPayload {
  name: string;
  slug: string;
  description?: string;
}

export interface UpdateTagPayload extends Partial<CreateTagPayload> {
  id: string;
}
