import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
  const router = useRouter();
  const { id } = router.query;
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (id)
      axios.get(`http://localhost:5000/profile/${id}`).then(res => {
        setUser(res.data.user);
        setPosts(res.data.posts);
      });
  }, [id]);

  return (
    <div className="max-w-xl mx-auto p-6">
      {user && (
        <div className="bg-white shadow rounded p-4 mb-6">
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="mt-2">{user.bio}</p>
        </div>
      )}
      <h3 className="text-lg font-semibold mb-2">Posts</h3>
      {posts.map(post => (
        <div className="bg-gray-100 rounded p-3 mb-2" key={post._id}>
          <div className="text-sm text-gray-500">{new Date(post.timestamp).toLocaleString()}</div>
          <div>{post.content}</div>
        </div>
      ))}
    </div>
  );
}
