import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", bio: "" });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/auth/register", form);
    router.push("/login");
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Account</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Name" className="w-full p-2 border rounded" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" type="email" className="w-full p-2 border rounded" onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" type="password" className="w-full p-2 border rounded" onChange={e => setForm({ ...form, password: e.target.value })} />
        <textarea placeholder="Short Bio" className="w-full p-2 border rounded" onChange={e => setForm({ ...form, bio: e.target.value })} />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Register</button>
      </form>
    </div>
  );
}
