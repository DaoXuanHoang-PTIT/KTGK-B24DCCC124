import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./ktgk_b24dccc124/navbar/Navbar";
import PostList from "./ktgk_b24dccc124/postlist/Postlist";
import PostDetail from "./ktgk_b24dccc124/postdetail/Postdetail";
import PostForm from "./ktgk_b24dccc124/postform/Postform";
import {Post} from "./types"
import Minhchim from "./img/Minhchim.jpg";
import barca from "./img/Screenshot 2025-10-30 142628.png";


export default function App() {
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, title: "Bí kíp làm giàu", author: "Đặng Công Minh", thumbnail: Minhchim, content: "Cách dùng dao tem rạch túi", category: "Skills", date: "30/10/2025" },
    { id: 2, title: "Hành trình khám phá hang động", author: "Nguyễn Khắc Bảo", thumbnail: barca, content: "How to play like M3p", category: "Thể thao", date: "29/10/2025" },
    { id: 1, title: "Thể thao hôm nay", author: "Đào Xuân Hoàng", thumbnail: "https://p16-common-sign.tiktokcdn-us.com/tos-useast8-p-0068-tx2/oMaeNxAfeAQUNdfDCGGjFQFkrIQULR8vUVOgaM~tplv-tiktokx-origin.image?dr=9636&x-expires=1761912000&x-signature=3kjlGmjOlYRsF%2FdU3FmAdyH1FmI%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=55bbe6a9&idc=useast8", content: "Pedri cứu vinicius khỏi đoàn tàu...", category: "Thể thao", date: "30/10/2025" },
  ]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} setPosts={setPosts} />} />
        <Route path="/create" element={<PostForm posts={posts} setPosts={setPosts} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} setPosts={setPosts} />} />
        <Route path="/posts/edit/:id" element={<PostForm posts={posts} setPosts={setPosts} />} />
      </Routes>
    </BrowserRouter>
  );
}
