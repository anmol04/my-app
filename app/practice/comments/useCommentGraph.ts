// useCommentGraph.ts
import { InfiniteData, useQueryClient } from "@tanstack/react-query";
import { Comment, Page } from "./types";

export const useCommentGraph = (postId: string) => {
  const client = useQueryClient();

  const queries = client
    .getQueryCache()
    .findAll({ queryKey: ["comments", postId] });

  const byId: Record<string, Comment> = {};
  const childrenByParent: Record<string, string[]> = {};

  for (const q of queries) {
    const data = q.state.data as InfiniteData<Page<Comment>> | undefined;
    if (!data) continue;

    for (const page of data.pages) {
      for (const c of page.items) {
        byId[c.id] = c;
        const key = c.parentId ?? "root";
        childrenByParent[key] = [
          ...(childrenByParent[key] || []),
          c.id,
        ];
      }
    }
  }

  return { byId, childrenByParent };
};