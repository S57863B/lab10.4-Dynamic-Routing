import type { BlogPost } from '../types';

export const posts: BlogPost[] = [
  {
    id: '1',
    slug: 'getting-started-with-react',
    title: 'Getting Started with React',
    content: 'React is a powerful library for building user interfaces. In this post, we explore the basics of components, state, and props.',
  },
  {
    id: '2',
    slug: 'mastering-typescript',
    title: 'Mastering TypeScript',
    content: 'TypeScript adds static typing to JavaScript, making your code more robust and easier to debug. Let us dive into interfaces and generics.',
  },
  {
    id: '3',
    slug: 'dynamic-routing-explained',
    title: 'Dynamic Routing Explained',
    content: 'Routing is essential for single-page applications. Here is how you map URLs to specific views dynamically.',
  }
];