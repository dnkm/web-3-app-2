import { useAction, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useNavigate } from "react-router";
import { useState } from "react";

export default function PostForm() {
  const createPost = useMutation(api.posts.createPost);
  const getRevision = useAction(api.revise.getRevision);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <form
        className="flex flex-col space-y-4 w-full max-w-md"
        onSubmit={async (e) => {
          e.preventDefault();
          await createPost({
            title,
            content,
          });
          navigate("/");
        }}
      >
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Title</legend>
          <input
            type="text"
            className="input"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Content</legend>
          <textarea
            className="textarea"
            name="content"
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </fieldset>

        {/* use revise action */}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={async () => {
            const revisedContent = await getRevision({
              title,
              content,
            });
            setContent(revisedContent);
          }}
        >
          Revise Content
        </button>

        <button type="submit" className="btn btn-primary">
          Create Post
        </button>
      </form>
    </div>
  );
}
