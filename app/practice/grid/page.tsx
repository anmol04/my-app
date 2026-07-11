"use client"
import { useEffect, useRef, useState } from "react";

const GRID_SIZE = 6;

const Grid = () => {
    const [order, setOrder] = useState<number[]>([]);
    const [isReplaying, setIsReplaying] = useState<boolean>(false);
    const [active, setActive] = useState<boolean[]>(Array(GRID_SIZE).fill(false));
    const timeoutRef = useRef<NodeJS.Timeout[]>([]);

    useEffect(() => {
        if (order.length === GRID_SIZE) {
            timeoutRef.current = []
            setIsReplaying(true);

            const reverseOrder = [...order].reverse();

            const startTimer = setTimeout(() => {
                reverseOrder.forEach((order, i) => {
                    const timer = setTimeout(() => {
                        setActive(prev => {
                            const copy = [...prev];
                            copy[order] = false;
                            return copy;
                        });

                        if (i === GRID_SIZE - 1) {
                            const endTimer = setTimeout(() => {
                                setOrder([]);
                                setIsReplaying(false);
                            }, 1000);
                            timeoutRef.current.push(endTimer);
                        }
                    }, 1000 * (i + 1));
                    timeoutRef.current.push(timer);
                });
            }, 2000);

            timeoutRef.current.push(startTimer);
        }

        () => {
            timeoutRef.current.forEach(clearTimeout);
        }
    }, [order])

    const handleClick = (idx: number) => {
        if (active[idx] || isReplaying) {
            return;
        }

        setOrder(prev => [...prev, idx]);
        setActive(prev => {
            const copy = [...prev];
            copy[idx] = !copy[idx];
            return copy;
        })
    }

    return <main className="w-full p-10">
        <div className="grid grid-cols-3 gap-4 mx-auto w-50">
            {Array.from({ length: 6 }).map((_, idx) =>
                <div
                    key={idx}
                    className={`h-12 w-12 border flex items-center justify-center font-bold text-black ${active[idx] ? 'bg-yellow-500 cursor-not-allowed' : 'bg-yellow-50 cursor-pointer'}`}
                    onClick={() => handleClick(idx)}>
                    {idx}
                </div>)}
        </div>
    </main>

};

export default Grid;