import { Link } from 'react-router-dom';
import { posts } from '../lib/posts';

export const BlogIndex = () => {
  return (
    <div>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{ margin: '1rem 0' }}>
            <Link to={`/blog/${post.slug}`}>
              <h3>{post.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};