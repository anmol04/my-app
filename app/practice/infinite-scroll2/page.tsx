"use client"
import { JSX, useEffect, useRef, useState } from "react";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const LIMIT = 10;

export default function InfiniteScroll(): JSX.Element {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  // Fetch posts from JSONPlaceholder
  const fetchPosts = async (): Promise<void> => {
    if (!hasMore) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_limit=${LIMIT}&_page=${page}`
      );

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      const data: Post[] = await res.json();

      // Stop if no more data
      if (data.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prev) => [...prev, ...data]);
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch whenever page changes
  useEffect(() => {
    fetchPosts();
  }, [page]);

  // Setup Intersection Observer
  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !loading && hasMore) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );

    const current = loaderRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [loading, hasMore]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-xl space-y-4">
        <h1 className="text-2xl font-semibold text-center mb-4">
          Infinite Scroll - Posts (TS)
        </h1>

        {posts.map((post) => (
          <div
            key={post.id}
            className="p-4 bg-white rounded-xl shadow"
          >
            <h2 className="font-semibold text-gray-800">
              {post.id}. {post.title}
            </h2>
            <p className="text-gray-600 text-sm mt-2">{post.body}</p>
          </div>
        ))}

        {/* Observer Target */}
        <div
          ref={loaderRef}
          className="h-12 flex items-center justify-center"
        >
          {loading && (
            <span className="text-sm text-gray-500">Loading more...</span>
          )}

          {!hasMore && (
            <span className="text-sm text-gray-400">
              🎉 You have reached the end
            </span>
          )}
        </div>
      </div>
    </div>
  );
}