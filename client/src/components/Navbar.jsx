import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";



function Navbar() {
  


  const { token, logout } = useAuth();
  console.log("NAVBAR TOKEN =>", token);

  return (
    <nav
  style={{
    background: "#1e293b",
    padding: "12px 20px",
    marginBottom: "20px",
  }}
>
  <div
    style={{
      maxWidth: "900px",
      margin: "auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white",
    }}
  >
    <h3>Blog App</h3>

    <div>
      <Link to="/" style={{ color: "white", marginRight: "12px" }}>
        Home
      </Link>

      {!token && (
        <>
          <Link to="/login" style={{ color: "white", marginRight: "12px" }}>
            Login
          </Link>
          <Link to="/register" style={{ color: "white" }}>
            Register
          </Link>
        </>
      )}

      {token && (
        <>
          <Link to="/create" style={{ color: "white", marginRight: "12px" }}>
            Create
          </Link>
          <Link to="/myposts" style={{ color: "white", marginRight: "12px" }}>
            My Posts
          </Link>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  </div>
</nav>

  );
}

export default Navbar;
