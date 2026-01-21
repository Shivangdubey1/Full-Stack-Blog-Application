import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function MyPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyPosts = async () => {
      const data = await apiRequest("/posts", "GET", null, token);
      setPosts(data.posts || []);
      setLoading(false);
    };

    fetchMyPosts();
  }, [token]);

  const handleDelete = async (id) => {
    const confirm = window.confirm("Delete this post?");
    if (!confirm) return;

    await apiRequest(`/posts/${id}`, "DELETE", null, token);
    setPosts(posts.filter((p) => p._id !== id));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Posts</h2>

      {posts.length === 0 && <p>No posts found.</p>}

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{post.title}</h3>

          <button onClick={() => navigate(`/edit/${post._id}`)}>
            Edit
          </button>{" "}
          <button onClick={() => handleDelete(post._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
