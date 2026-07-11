import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchCommentsPage } from "./api";

export const useInfiniteComments = (
  postId: string,
  parentId: string | null,
  enabled = true
) =>
  useInfiniteQuery({
    queryKey: ["comments", postId, parentId ?? "root"],

    queryFn: ({ pageParam }) =>
      fetchCommentsPage(postId, parentId, pageParam ?? null),

    initialPageParam: null,
    enabled,

    getNextPageParam: (last) => last.nextCursor,
  });