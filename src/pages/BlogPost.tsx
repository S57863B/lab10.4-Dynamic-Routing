import { useParams, Link } from 'react-router-dom';
import { posts } from '../lib/posts';

export const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container">
        <h2>Post not found</h2>
        <Link to="/blog">← Back to blog</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <article className="article-content">
        <h1>{post.title}</h1>
        <p>{post.content}</p>
      </article>
      <Link to="/blog">← Back to all posts</Link>
    </div>
  );
};