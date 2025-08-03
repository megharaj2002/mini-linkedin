import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/posts").then((res) => setPosts(res.data));
  }, []);

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">📰 Public Post Feed</h1>
      <Link href="/create-post" className="text-blue-500">➕ Create Post</Link>
      {posts.map((post) => (
        <div className="bg-white rounded-lg shadow p-4 mt-4" key={post._id}>
          <div className="font-semibold text-lg">{post.authorName}</div>
          <div className="text-sm text-gray-500">
            {new Date(post.timestamp).toLocaleString()}
          </div>
          <div className="mt-2">{post.content}</div>
        </div>
      ))}
    </div>
  );
}