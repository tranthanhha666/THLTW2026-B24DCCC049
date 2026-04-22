export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  skills?: string[];
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    github?: string;
    email?: string;
  };
}
