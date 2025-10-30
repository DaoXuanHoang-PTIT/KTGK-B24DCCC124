import { useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "../postcard/Postcard";
import { Post } from "/Users/daoho/ktgk-b24dccc124/src/types";

export default function PostList({
  posts,
  setPosts,
}: {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}) {
  const [search, setSearch] = useState("");

  const handleDelete = (id: number) => {
    // ✅ Dùng window.confirm thay vì confirm
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?"))
      setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>Danh sách bài viết ({posts.length})</h2>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Tìm theo tiêu đề..."
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 10,
        }}
      >
        {posts
          .filter((p) =>
            p.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((p) => (
            <PostCard key={p.id} post={p} onDelete={handleDelete} />
          ))}
      </div>
      <Link to="/create">
        <button>+ Viết bài mới</button>
      </Link>
    </div>
  );
}
