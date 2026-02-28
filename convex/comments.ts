import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createComment = mutation({
  args: {
    postId: v.id("post"),
    content: v.string(),
  },
  handler: async (ctx, { postId, content }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const user = await ctx.db.get(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const comment = {
      postId,
      content,
      authorId: userId,
      authorName: user.email!.split("@")[0], // Use the part of the email before the "@" as the author name
    };
    await ctx.db.insert("comment", comment);
  },
});

export const getCommentsForPost = query({
  args: {
    postId: v.id("post"),
  },
  handler: async (ctx, { postId }) => {
    const comments = await ctx.db
      .query("comment")
      .withIndex("postId", (q) => q.eq("postId", postId))
      .order("asc")
      .collect();
    return comments;
  },
});
