import { useMemo, useState } from "react";
import { useInfiniteComments } from "./useInfiniteComments";
import { useCommentGraph } from "./useCommentGraph";
import { buildVisibleList } from "./buildVisibleList";
import { CommentItem } from "./CommentItem";

export const CommentsList = ({ postId }: { postId: string }) => {
  const [expanded, setExpanded] = useState(new Set<string>());

  // load root comments
  useInfiniteComments(postId, null);

  // ✅ graph created here
  const graph = useCommentGraph(postId);

  const visible = useMemo(() => {
    const res: any[] = [];
    buildVisibleList("root", 0, graph, expanded, res);
    return res;
  }, [graph, expanded]);

  return (
    <>
      {visible.map((v) => (
        <CommentItem
          key={v.id}
          id={v.id}
          depth={v.depth}
          comment={graph.byId[v.id]}   // 👈 pass only the comment
          expanded={expanded}
          toggle={(id: string) => {
            const next = new Set(expanded);
            next.has(id) ? next.delete(id) : next.add(id);
            setExpanded(next);
          }}
        />
      ))}
    </>
  );
};