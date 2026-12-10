import { blogContent, orchjiragmail, quantum, orchconf, widgets} from './blogContent';
import { orchconfWidgets } from './orchconfWidgets';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  content: string;
  hasDemo: boolean;
  featured: boolean;
  hasWidgets: boolean;
  widgets: Record<string, string>;
}

export const blogs: BlogPost[] = [
  {
    id: 'bob-migration',
    title: 'Rebuilding My Game in React: A 4-Hour Migration with IBM Bob',
    slug: 'bob-migration',
    date: '2026-02-19',
    excerpt: 'A technical post-mortem documenting the migration of a 257-line HTML file to a production-ready React application using Bob AI. Learn about configuration strategies, architectural decisions, and lessons learned from AI-assisted development.',
    tags: ['React', 'TypeScript', 'AI', 'Framework Migration', 'Bob'],
    readTime: '15 min read',
    content: blogContent,
    hasDemo: true,
    featured: true,
    hasWidgets: false,
    widgets: {}
  },
  {
    id: 'orch-jira-gmail',
    title: 'Connecting watsonx Orchestrate to Prebuilt Google and Jira Agents',
    slug: 'orch-jira-gmail',
    date: '2026-03-02',
    excerpt: 'A walkthrough of my experience connecting a watsonx Orchestrate instance to the pre-built Jira and Google tools/agents',
    tags: ['How-To', 'Orchestrate', 'AI', 'OAuth 2.0'],
    readTime: '15 min read',
    content: orchjiragmail,
    hasDemo: false,
    featured: false,
    hasWidgets: false,
    widgets: {}
  },
  {
    id: 'quantum1',
    title: 'A Better Question Than P Versus NP',
    slug: 'quantum',
    date: '2026-03-17',
    excerpt: 'A practical overview of quantum computing: the complexity theory behind it, the algorithms that work, and where the hardware stands today.',
    tags: ['Quantum Computing', 'Complexity Theory', 'P Versus NP', 'Harvest Now, Decrypt Later'],
    readTime: '35 min read',
    content: quantum,
    hasDemo: false,
    featured: true, 
    hasWidgets: true,
    widgets: widgets
  },
  {
    id: 'orchconf',
    title: 'When an Event Deserves an Agent',
    slug: 'orchconf',
    date: '2026-12-10',
    excerpt: 'When, how, and why you should make an Orchestrate agent a consumer for your Kafka topic in Confluent',
    tags: ['Orchestrate', 'Confluent', 'Event-Driven Agents'],
    readTime: '15 min read',
    content: orchconf,
    hasDemo: false,
    featured: true,
    hasWidgets: true,
    widgets: orchconfWidgets
  }
  // Add more blog posts here in the future
];

export const getBlogBySlug = (slug: string): BlogPost | undefined => {
  return blogs.find(blog => blog.slug === slug);
};

export const getFeaturedBlogs = (): BlogPost[] => {
  return blogs.filter(blog => blog.featured);
};

export const getAllBlogs = (): BlogPost[] => {
  return blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};