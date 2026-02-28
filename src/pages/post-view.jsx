import { useMutation, useQuery } from "convex/react";
import { useParams } from "react-router";
import { api } from "../../convex/_generated/api";

export default function PostViewPage() {
  const { postId } = useParams();
  const post = useQuery(api.posts.getPost, { postId });
  const comments = useQuery(api.comments.getCommentsForPost, { postId });

  if (!post) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Post Details</h1>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        {post.title}
        <span className="text-sm text-gray-500 ml-5">By {post.authorName}</span>
      </h1>

      <p>{post.content}</p>

      {/* comments */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Comments</h2>
        {comments &&
          comments.map((comment) => (
            <div
              key={comment._id}
              className="border-b py-2 flex justify-between items-center"
            >
              <p className="text-gray-700">{comment.content}</p>
              <p className="text-sm text-gray-500">By {comment.authorName}</p>
            </div>
          ))}

        <CommentForm postId={postId} />
      </div>
    </div>
  );
}

function CommentForm({ postId }) {
  const createComment = useMutation(api.comments.createComment);
  return (
    <form
      className="mt-4 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const content = formData.get("content");
        createComment({ postId, content });
        e.target.reset();
      }}
    >
      <input
        name="content"
        className="input input-bordered w-full"
        placeholder="Write a comment..."
        required
      />
      <button className="btn" type="submit">
        Comment
      </button>
    </form>
  );
}
