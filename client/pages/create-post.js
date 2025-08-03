import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

export default function CreatePost() {
  const [content, setContent] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    await axios.post("http://localhost:5000/posts", { content }, {
      headers: { Authorization: token },
    });
    router.push("/");
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Post</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          placeholder="What's on your mind?"
          className="w-full p-2 border rounded"
          rows="4"
          onChange={(e) => setContent(e.target.value)}
        />
        <button className="bg-purple-500 text-white px-4 py-2 rounded">Post</button>
      </form>
    </div>
  );
}