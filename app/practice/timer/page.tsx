'use client'

import { useEffect, useRef, useState } from "react";

const Timer = () => {
    const [seconds, setSeconds] = useState<number>(0);
    const [input, setInput] = useState<string>('');
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (!isRunning) return;

        timeoutRef.current = setInterval(() => {
            setSeconds(prev => {
                if (prev <= 1) {
                    setIsRunning(false);
                    if (timeoutRef.current) {
                        clearInterval(timeoutRef.current);
                    }
                    return 0;
                }
                return prev - 1;
            })
        }, 1000);

        return () => {
            if (timeoutRef.current) {
                clearInterval(timeoutRef.current);
            }
        }
    }, [isRunning]);

    const handleStart = () => {
        if (seconds === 0) {
            const timer = +input;

            if (isNaN(timer) || timer <= 0) {
                return;
            }

            setSeconds(timer);
        }
        setIsRunning(true);
    }

    const handlePause = () => {
        setIsRunning(false);
    }

    const handleReset = () => {
        setIsRunning(false);
        setInput('');
        setSeconds(0);
        if (timeoutRef.current) {
            clearInterval(timeoutRef.current);
        }
    }

    return <main className="p-20">
        <div className="mx-auto w-100 bg-white p-4 rounded text-black text-center">
            <h2 className="mb-2 text-2xl">{`${seconds} s`}</h2>
            <input type="text" className="p-2 rounded mb-4 border w-full" value={input} placeholder="Enter seconds" onChange={(event) => setInput(event.target.value)} />
            <div className="flex justify-between">
                <button type="button" className="w-[30%] border rounded bg-green-200" onClick={handleStart}>Start</button>
                <button type="button" className="w-[30%] border rounded bg-yellow-200" onClick={handlePause}>Pause</button>
                <button type="button" className="w-[30%] border rounded bg-red-200" onClick={handleReset}>Reset</button>
            </div>
        </div>
    </main>
}

export default Timer;