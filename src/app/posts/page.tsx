import { Suspense } from "react";
import SlowData from "../components/SlowData";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default async function PostsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 60 },
  });

  const posts: Post[] = await res.json();
  const firstTenPosts = posts.slice(0, 10);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Posts</h1>

      <ul className="space-y-4">
        {firstTenPosts.map((post) => (
          <li key={post.id} className="p-4 border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-gray-600 mt-2">
              {post.body.slice(0, 80)}...
            </p>
          </li>
        ))}
      </ul>

      <Suspense
        fallback={
          <div className="p-4 border rounded animate-pulse bg-gray-200">
            Loading extra content...
          </div>
        }
      >
        <SlowData />
      </Suspense>
    </main>
  );
}