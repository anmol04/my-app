"use client";

import React, { useEffect, useRef, useState } from "react";
import "./page.scss";

const formatTime = (totalSeconds: number) => {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  return {
    hrs: String(hrs).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
    secs: String(secs).padStart(2, "0"),
  };
};

const Stopwatch: React.FC = () => {
  const [time, setTime] = useState<number>(0); // time in seconds
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const { hrs, mins, secs } = formatTime(time);

  return (
    <div className="stopwatch">
      <h1 className="stopwatch__title">Stopwatch</h1>

      <div className="stopwatch__time">
        <div className="time-box">
          <span>{hrs}</span>
          <p>Hr</p>
        </div>

        <span className="separator">:</span>

        <div className="time-box">
          <span>{mins}</span>
          <p>Min</p>
        </div>

        <span className="separator">:</span>

        <div className="time-box">
          <span>{secs}</span>
          <p>Sec</p>
        </div>
      </div>

      <div className="stopwatch__actions">
        {!isRunning ? (
          <button onClick={handleStart}>Start</button>
        ) : (
          <button onClick={handlePause}>Pause</button>
        )}

        <button onClick={handleReset} className="reset-btn">
          Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;