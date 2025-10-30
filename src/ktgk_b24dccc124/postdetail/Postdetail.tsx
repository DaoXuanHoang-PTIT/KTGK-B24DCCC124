import { useParams, useNavigate } from "react-router-dom";
import { Post } from "/Users/daoho/ktgk-b24dccc124/src/types";

export default function PostDetail({
  posts,
  setPosts,
}: {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}) {
  const { id } = useParams();
  const nav = useNavigate();
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return <p>Bài viết không tồn tại.</p>;

  const handleDelete = () => {
    // ✅ Dùng window.confirm để tránh lỗi ESLint
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== post.id));
      nav("/");
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "auto" }}>
      <img
        src={post.thumbnail}
        alt={post.title}
        style={{ width: "100%", height: 250, objectFit: "cover" }}
      />
      <h2>{post.title}</h2>
      <p>
        <b>{post.author}</b> - {post.date}
      </p>
      <p>{post.content}</p>
      <button onClick={() => nav("/")}>Quay lại</button>
      <button onClick={() => nav(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
      <button onClick={handleDelete}>Xóa bài viết</button>
    </div>
  );
}
