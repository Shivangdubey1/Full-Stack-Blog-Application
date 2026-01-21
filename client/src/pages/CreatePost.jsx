import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const { token } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await apiRequest(
      "/posts",
      "POST",
      { title, imageURL, content },
      token
    );

    if (data.message) {
      setError(data.message);
    } else {
      navigate("/");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create New Post</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: "block", marginBottom: "10px" }}
        />

        <input
          placeholder="Image URL (optional)"
          value={imageURL}
          onChange={(e) => setImageURL(e.target.value)}
          style={{ display: "block", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          style={{ display: "block", width: "100%" }}
        />

        <button style={{ marginTop: "10px" }}>Create Post</button>
      </form>
    </div>
  );
}
