import { Link } from "react-router-dom";
import {Post} from "/Users/daoho/ktgk-b24dccc124/src/types"

export default function PostCard({ post, onDelete }: { post: Post; onDelete: (id: number) => void; }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 10 }}>
      <img src={post.thumbnail} alt={post.title} style={{ width: "100%", height: 120, objectFit: "cover" }} />
      <h3>{post.title}</h3>
      <p><b>{post.author}</b> - {post.date}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <div>
        <Link to={`/posts/${post.id}`}>Đọc thêm</Link> |{" "}
        <button onClick={() => onDelete(post.id)}>Xóa</button>
      </div>
    </div>
  );
}
