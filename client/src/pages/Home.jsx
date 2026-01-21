import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await apiRequest("/posts");
        setPosts(data.posts || []);
      } catch (err) {
        console.error("Failed to load posts");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <p>Loading blogs...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">Latest Blogs</h2>

      {posts.length === 0 && (
        <p className="muted-text">No blog posts available.</p>
      )}

      <div className="post-grid">
        {posts.map((post) => (
          <div className="card post-card" key={post._id}>
            <h3 className="post-title">{post.title}</h3>

            <p className="post-meta">
              By <strong>{post.username}</strong> •{" "}
              {new Date(post.createdAt).toLocaleDateString()}
            </p>

            <Link className="read-more" to={`/post/${post._id}`}>
              Read more →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
