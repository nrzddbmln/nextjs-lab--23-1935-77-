interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface PageProps {
  params: {
    id: string;
  };
}

export default async function PostPage({ params }: PageProps) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}`
  );

  const post: Post = await res.json();

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <a
        href="/posts"
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← Back to Posts
      </a>

      <div className="p-6 border rounded-lg shadow-sm">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

        <p className="text-gray-700 mb-4">{post.body}</p>

        <p className="text-sm text-gray-500">
          Author User ID: {post.userId}
        </p>
      </div>
    </main>
  );
}

export async function generateStaticParams() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  return posts.slice(0, 10).map((post) => ({
    id: post.id.toString(),
  }));
}