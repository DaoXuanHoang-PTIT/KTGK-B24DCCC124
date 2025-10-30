import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {Post} from "/Users/daoho/ktgk-b24dccc124/src/types"; 

export default function PostForm({ posts, setPosts }: { posts: Post[]; setPosts: React.Dispatch<React.SetStateAction<Post[]>>; }) {
  const nav = useNavigate();
  const { id } = useParams();
  const editing = !!id;
  const oldPost = posts.find(p => p.id === Number(id));

  const [form, setForm] = useState<Post>(oldPost || { id: Date.now(), title: "", author: "", thumbnail: "", content: "", category: "Khác", date: new Date().toLocaleDateString() });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (form.title.length < 10 || form.author.length < 3 || form.content.length < 50) return alert("Dữ liệu không hợp lệ!");
    if (editing) {
      setPosts(posts.map(p => p.id === form.id ? form : p));
      alert("Cập nhật thành công!");
      nav(`/posts/${form.id}`);
    } else {
      setPosts([...posts, form]);
      alert("Đăng bài thành công!");
      nav("/");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto" }}>
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>
      <input name="title" placeholder="Tiêu đề" value={form.title} onChange={handleChange} /><br />
      <input name="author" placeholder="Tác giả" value={form.author} onChange={handleChange} /><br />
      <input name="thumbnail" placeholder="URL ảnh" value={form.thumbnail} onChange={handleChange} /><br />
      <textarea name="content" rows={10} placeholder="Nội dung..." value={form.content} onChange={handleChange}></textarea><br />
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Công nghệ</option><option>Du lịch</option><option>Ẩm thực</option><option>Đời sống</option><option>Thể thao</option><option>Skills</option><option>Khác</option>
      </select><br />
      <button onClick={handleSubmit}>{editing ? "Cập nhật" : "Đăng bài"}</button>
      <button onClick={() => nav(-1)}>Hủy</button>
    </div>
  );
}
