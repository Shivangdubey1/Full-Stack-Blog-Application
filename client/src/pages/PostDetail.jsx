import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiRequest } from "../api/api";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      const data = await apiRequest(`/posts/${id}`);
      console.log("POST DETAIL API RESPONSE:", data);

      if (data.message) {
        setError(data.message);
      } else {
        setPost(data);
      }

      setLoading(false);
    };

    fetchPost();
  }, [id]);

  if (loading) return <p>Loading post...</p>;
  if (error) return <p>{error}</p>;
  if (!post) return <p>Post not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>

      <p>
        By <strong>{post.username}</strong> •{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      {post.imageURL && (
        <img
          src={post.imageURL}
          alt={post.title}
          style={{ maxWidth: "100%", margin: "20px 0" }}
        />
      )}

      <p style={{ whiteSpace: "pre-line" }}>{post.content}</p>
    </div>
  );
}
