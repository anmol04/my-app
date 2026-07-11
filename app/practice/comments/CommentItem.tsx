import { useInfiniteComments } from "./useInfiniteComments";

// CommentItem.tsx
export const CommentItem = ({
  id,
  depth,
  comment,
  expanded,
  toggle,
}: any) => {
  // fetch replies when opened
  useInfiniteComments("post-1", id, expanded.has(id));

  return (
    <div style={{ marginLeft: depth * 16 }}>
      {comment.content}

      <button onClick={() => toggle(id)}>
        Replies ({comment.replyCount})
      </button>
    </div>
  );
};