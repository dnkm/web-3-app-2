import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function HomePage() {
  const posts = useQuery(api.posts.getPosts);

  return (
    <div className="container mx-auto p-4">
      <div className="text-lg text-gray-600 mb-8">
        {posts?.map((post) => <Post key={post._id} post={post} />) ||
          "No posts yet!"}
      </div>
    </div>
  );
}

function Post({ post }) {
  return (
    <div className="mb-6 p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">{post.title}</h2>
      <p className="text-gray-700 mb-2">{post.content}</p>
      <span className="text-sm text-gray-500">By {post.authorName}</span>
    </div>
  );
}
