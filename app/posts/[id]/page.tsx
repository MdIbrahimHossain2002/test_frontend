"use client";

import { useFetch } from "@/hooks/useFetch";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function PostDetails({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: post, loading, error } = useFetch<Post>(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  if (loading) return <p className="text-center py-10">Loading post...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;
  if (!post) return <p className="text-center py-10">Post not found.</p>;

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] px-6 py-12">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{post.title}</h1>
        <p className="mt-4 text-gray-700 text-base md:text-lg">{post.body}</p>
      </div>
    </main>
  );
}
