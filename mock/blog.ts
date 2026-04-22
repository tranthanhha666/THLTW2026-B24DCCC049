import type { Post, PostListItem, Tag } from '@/models/blog';

const mockTags: Tag[] = [
  { id: '1', name: 'React', slug: 'react', description: 'React library and ecosystem', postCount: 5 },
  { id: '2', name: 'TypeScript', slug: 'typescript', description: 'TypeScript programming language', postCount: 3 },
  { id: '3', name: 'Web Development', slug: 'web-development', description: 'General web development', postCount: 8 },
  { id: '4', name: 'JavaScript', slug: 'javascript', description: 'Core JavaScript', postCount: 6 },
];

const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with React',
    slug: 'getting-started-with-react',
    content: `# Getting Started with React

React is a JavaScript library for building user interfaces with reusable components.

## Why React?

- **Component-Based**: Build encapsulated components and reuse them
- **Learn Once, Write Anywhere**: Use React to build applications for web, mobile, and more
- **Virtual DOM**: Efficient rendering with virtual DOM

## Installation

\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

## Your First Component

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}
\`\`\`

Start your journey with React today!`,
    excerpt: 'Learn the basics of React and how to get started with building components.',
    featuredImage: 'https://via.placeholder.com/800x400?text=React',
    author: 'John Developer',
    tags: [mockTags[0], mockTags[2]],
    status: 'published',
    viewCount: 142,
    createdAt: '2026-04-20T10:00:00Z',
    updatedAt: '2026-04-20T10:00:00Z',
    publishedAt: '2026-04-20T10:00:00Z',
  },
  {
    id: '2',
    title: 'TypeScript Best Practices',
    slug: 'typescript-best-practices',
    content: `# TypeScript Best Practices

Master TypeScript with these essential best practices.

## Use Strict Mode

Always enable strict mode in your tsconfig.json:

\`\`\`json
{
  "compilerOptions": {
    "strict": true
  }
}
\`\`\`

## Type Safety

Write explicit types for better safety:

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

function getUser(id: number): User {
  // Implementation
  return {} as User;
}
\`\`\`

These practices will help you write more maintainable code.`,
    excerpt: 'Essential TypeScript best practices for writing better code.',
    featuredImage: 'https://via.placeholder.com/800x400?text=TypeScript',
    author: 'Jane Developer',
    tags: [mockTags[1], mockTags[3]],
    status: 'published',
    viewCount: 98,
    createdAt: '2026-04-19T12:00:00Z',
    updatedAt: '2026-04-19T12:00:00Z',
    publishedAt: '2026-04-19T12:00:00Z',
  },
  {
    id: '3',
    title: 'Web Development Trends 2026',
    slug: 'web-development-trends-2026',
    content: `# Web Development Trends 2026

Stay updated with the latest trends in web development.

## AI Integration

AI is becoming central to web applications.

## Edge Computing

Move computation closer to users for better performance.

## Web Components

Build reusable web components with standards.`,
    excerpt: 'Explore the latest trends and technologies in web development.',
    featuredImage: 'https://via.placeholder.com/800x400?text=Web+Dev',
    author: 'Tech Writer',
    tags: [mockTags[2]],
    status: 'published',
    viewCount: 256,
    createdAt: '2026-04-18T08:00:00Z',
    updatedAt: '2026-04-18T08:00:00Z',
    publishedAt: '2026-04-18T08:00:00Z',
  },
];

export default {
  'GET /api/blog/posts': (req: any, res: any) => {
    const { page = 1, pageSize = 9, search, tag, status } = req.query;
    let filtered = [...mockPosts];

    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (tag) {
      filtered = filtered.filter((p) =>
        p.tags.some((t) => t.slug === tag)
      );
    }

    if (status) {
      filtered = filtered.filter((p) => p.status === status);
    }

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = filtered.slice(startIndex, endIndex).map((post) => ({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      featuredImage: post.featuredImage,
      author: post.author,
      tags: post.tags,
      viewCount: post.viewCount,
      createdAt: post.createdAt,
      publishedAt: post.publishedAt,
    }));

    res.status(200).json({
      items,
      total: filtered.length,
      page: Number(page),
      pageSize: Number(pageSize),
    });
  },

  'GET /api/blog/posts/:id': (req: any, res: any) => {
    const post = mockPosts.find((p) => p.id === req.params.id);
    if (post) {
      res.status(200).json(post);
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  },

  'GET /api/blog/posts/slug/:slug': (req: any, res: any) => {
    const post = mockPosts.find((p) => p.slug === req.params.slug);
    if (post) {
      res.status(200).json(post);
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  },

  'POST /api/blog/posts/:id/views': (req: any, res: any) => {
    const post = mockPosts.find((p) => p.id === req.params.id);
    if (post) {
      post.viewCount += 1;
      res.status(200).json({ viewCount: post.viewCount });
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  },

  'POST /api/blog/posts': (req: any, res: any) => {
    const newPost: Post = {
      id: String(Date.now()),
      ...req.body,
      viewCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: req.body.status === 'published' ? new Date().toISOString() : undefined,
      tags: req.body.tags.map((tagId: string) => mockTags.find((t) => t.id === tagId)).filter(Boolean),
    };
    mockPosts.push(newPost);
    res.status(201).json(newPost);
  },

  'PUT /api/blog/posts/:id': (req: any, res: any) => {
    const index = mockPosts.findIndex((p) => p.id === req.params.id);
    if (index !== -1) {
      mockPosts[index] = {
        ...mockPosts[index],
        ...req.body,
        id: req.params.id,
        updatedAt: new Date().toISOString(),
        publishedAt: req.body.status === 'published' ? new Date().toISOString() : mockPosts[index].publishedAt,
        tags: req.body.tags.map((tagId: string) => mockTags.find((t) => t.id === tagId)).filter(Boolean),
      };
      res.status(200).json(mockPosts[index]);
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  },

  'DELETE /api/blog/posts/:id': (req: any, res: any) => {
    const index = mockPosts.findIndex((p) => p.id === req.params.id);
    if (index !== -1) {
      mockPosts.splice(index, 1);
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Post not found' });
    }
  },

  'GET /api/blog/tags': (req: any, res: any) => {
    res.status(200).json({
      items: mockTags,
      total: mockTags.length,
    });
  },

  'GET /api/blog/tags/:id': (req: any, res: any) => {
    const tag = mockTags.find((t) => t.id === req.params.id);
    if (tag) {
      res.status(200).json(tag);
    } else {
      res.status(404).json({ message: 'Tag not found' });
    }
  },

  'POST /api/blog/tags': (req: any, res: any) => {
    const newTag: Tag = {
      id: String(Date.now()),
      ...req.body,
      postCount: 0,
      createdAt: new Date().toISOString(),
    };
    mockTags.push(newTag);
    res.status(201).json(newTag);
  },

  'PUT /api/blog/tags/:id': (req: any, res: any) => {
    const index = mockTags.findIndex((t) => t.id === req.params.id);
    if (index !== -1) {
      mockTags[index] = { ...mockTags[index], ...req.body, id: req.params.id };
      res.status(200).json(mockTags[index]);
    } else {
      res.status(404).json({ message: 'Tag not found' });
    }
  },

  'DELETE /api/blog/tags/:id': (req: any, res: any) => {
    const index = mockTags.findIndex((t) => t.id === req.params.id);
    if (index !== -1) {
      mockTags.splice(index, 1);
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Tag not found' });
    }
  },

  'GET /api/blog/author': (req: any, res: any) => {
    res.status(200).json({
      id: '1',
      name: 'John Developer',
      avatar: 'https://via.placeholder.com/150?text=Developer',
      bio: 'Full-stack developer passionate about web technologies and open source.',
      skills: ['React', 'TypeScript', 'Node.js', 'Web Development', 'UI/UX Design'],
      socialLinks: {
        github: 'https://github.com',
        twitter: 'https://twitter.com',
        linkedin: 'https://linkedin.com',
        email: 'developer@example.com',
      },
    });
  },

  'PUT /api/blog/author': (req: any, res: any) => {
    res.status(200).json({ ...req.body, id: '1' });
  },
};
