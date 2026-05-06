import taskManagerService from '@/services/taskmanager';

export const initializeSampleData = () => {
  const existingTasks = taskManagerService.getAllTasks();
  if (existingTasks.length > 0) {
    console.log('Tasks already exist, skipping initialization');
    return;
  }

  const sampleTasks = [
    {
      title: 'Design homepage mockup',
      description: 'Create a responsive design for the homepage using Figma',
      priority: 'high' as const,
      status: 'inProgress' as const,
      deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['design', 'frontend', 'urgent'],
    },
    {
      title: 'Setup database schema',
      description: 'Design and create database tables for user management system',
      priority: 'high' as const,
      status: 'todo' as const,
      deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['backend', 'database'],
    },
    {
      title: 'Write API documentation',
      description: 'Document all REST API endpoints with examples',
      priority: 'medium' as const,
      status: 'todo' as const,
      deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['documentation', 'backend'],
    },
    {
      title: 'Code review for pull request #42',
      description: 'Review and provide feedback on the user authentication module',
      priority: 'medium' as const,
      status: 'inProgress' as const,
      deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['code-review', 'security'],
    },
    {
      title: 'Fix responsive design issues',
      description: 'Fix mobile layout issues reported in bug #156',
      priority: 'high' as const,
      status: 'todo' as const,
      deadline: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['bug-fix', 'frontend'],
    },
    {
      title: 'Setup CI/CD pipeline',
      description: 'Configure GitHub Actions for automated testing and deployment',
      priority: 'medium' as const,
      status: 'done' as const,
      deadline: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['devops', 'automation'],
    },
    {
      title: 'Create unit tests',
      description: 'Write unit tests for utility functions and components',
      priority: 'medium' as const,
      status: 'done' as const,
      deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['testing', 'frontend'],
    },
    {
      title: 'Optimize image loading',
      description: 'Implement lazy loading and image optimization techniques',
      priority: 'low' as const,
      status: 'todo' as const,
      deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ['optimization', 'frontend'],
    },
  ];

  sampleTasks.forEach(task => {
    taskManagerService.addTask(task as any);
  });

  console.log('Sample tasks initialized successfully!');
};

export const clearAllTasks = () => {
  taskManagerService.clearAllTasks();
  console.log('All tasks cleared!');
};
