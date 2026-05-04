import { useParams, Link } from 'react-router-dom';
import { posts } from '../lib/posts';

export const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div>
        <h2>Post not found</h2>
        <Link to="/blog">Back to blog</Link>
      </div>
    );
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <p style={{ lineHeight: '1.6' }}>{post.content}</p>
      <Link to="/blog">← Back to all posts</Link>
    </article>
  );
};