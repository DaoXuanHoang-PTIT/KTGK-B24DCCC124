import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();
  return (
    <nav style={{ padding: "10px", background: "#eee", display: "flex", gap: "20px" }}>
      <h3 style={{ cursor: "pointer" }} onClick={() => nav("/")}></h3>
      <NavLink to="/" style={{ textDecoration: "none" }}>Trang chủ</NavLink>
      <button onClick={() => nav("/create")}>+ Viết bài</button>
    </nav>
  );
}
