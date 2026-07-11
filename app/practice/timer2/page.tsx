'use client'

import React, { useEffect, useRef, useState } from "react";

const CountdownTimer: React.FC = () => {
  const [seconds, setSeconds] = useState<number>(0);
  const [input, setInput] = useState<string>("");
  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleStartResume = () => {
    if (!isRunning) {
      // start from input if timer never started
      if (seconds === 0) {
        const value = parseInt(input);
        if (isNaN(value) || value <= 0) return;
        setSeconds(value);
      }

      setIsRunning(true);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setInput("");

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 text-black">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 text-center">

        <h1 className="text-2xl font-bold mb-6">Countdown Timer</h1>

        <div className="text-5xl font-mono mb-6">{seconds}s</div>

        <input
          type="number"
          placeholder="Enter seconds"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border rounded p-2 w-full mb-4"
        />

        <div className="flex justify-center gap-3">

          <button
            onClick={handleStartResume}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            {isRunning ? 'Resume' : 'Start'}
          </button>

          <button
            onClick={handlePause}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Pause
          </button>

          <button
            onClick={handleReset}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Reset
          </button>

        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;