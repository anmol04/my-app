"use client"

import { useEffect, useRef, useState } from "react";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}


const LIMIT = 10;

const InfiniteScroll = () => {
    const [page, setPage] = useState<number>(1);
    const [posts, setPosts] = useState<Post[]>([]);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [loading, setLoading] = useState<boolean>(false);
    const loadingRef = useRef<HTMLDivElement | null>(null);

    const fetchPosts = async () => {
        if (!hasMore) return;

        setLoading(true);

        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${LIMIT}&_page=${page}`);

            if (!response.ok) {
                throw new Error("Network response was not ok");
            }

            const data = await response.json() || [];


            if (!data.length) {
                setHasMore(false);
            } else {
                setPosts((prev) => ([...prev, ...data]));
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }

    }


    useEffect(() => {
        fetchPosts();
    }, [page]);

    useEffect(() => {
        if (!hasMore) return;

        const observer = new IntersectionObserver((entries) => {
            const entry = entries[0];

            if (entry.isIntersecting && !loading) {
                setPage(prev => prev + 1);
            }
        },
            {
                threshold: 1
            });

        const current = loadingRef.current;

        if (current) {
            observer.observe(current);
        }

        return () => {
            if (current) {
                observer.unobserve(current);
            }
        }
    }, []);


    return <div className="">
        <h1>Infinite Scroll</h1>

        <div>
            {posts?.map(({ userId, id, title, body }) => <div key={id}>
                <h2>{`${id} ${title}`}</h2>
                <p>{body}</p>
            </div>)}
        </div>

        <div ref={loadingRef}>
            {loading && <div>Loading...</div>}

            {!hasMore && <div>You have reached the end</div>}
        </div>
    </div>

}

export default InfiniteScroll;