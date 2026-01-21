import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [error, setError] = useState("");

  
  useEffect(() => {
    const fetchPost = async () => {
      const data = await apiRequest(`/posts/${id}`);

      if (data.message) {
        setError(data.message);
      } else {
        setTitle(data.title);
        setContent(data.content);
        setImageURL(data.imageURL || "");
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await apiRequest(
      `/posts/${id}`,
      "PUT",
      { title, content, imageURL },
      token
    );

    if (data.message) {
      setError(data.message);
    } else {
      navigate("/myposts");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Post</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: "block", marginBottom: "10px" }}
        />

        <input
          placeholder="Image URL"
          value={imageURL}
          onChange={(e) => setImageURL(e.target.value)}
          style={{ display: "block", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          style={{ width: "100%" }}
        />

        <button style={{ marginTop: "10px" }}>
          Update Post
        </button>
      </form>
    </div>
  );
}
