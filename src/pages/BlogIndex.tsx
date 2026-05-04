import { Link } from 'react-router-dom';
import { posts } from '../lib/posts';

export const BlogIndex = () => {
  return (
    <div className="container">
      <h1>Latest Posts</h1>
      <ul style={{ padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} className="post-card">
            <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
              <h3>{post.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};