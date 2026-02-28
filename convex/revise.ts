import { v } from "convex/values";
import { action } from "./_generated/server";
import Together from "together-ai";

async function callLLM(title: string, content: string): Promise<string> {
  const together = new Together({
    apiKey: process.env.TOGETHER_API_KEY,
  });

  const prompt = `Somebody is making a forum post using the following title and content. Please revise the content and send it back only the revised content.
  title: ${title}, 
  content: ${content}`;

  const response = await together.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "google/gemma-3n-E4B-it",
  });

  const text = response.choices?.[0]?.message?.content?.trim() ?? "0";
  return text;
}

export const getRevision = action({
  args: {
    title: v.string(),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    return await callLLM(args.title, args.content);
  },
});
