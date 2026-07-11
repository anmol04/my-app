"use client"
import React, { JSX, useEffect, useRef, useState } from "react";

const GRID_SIZE = 6;

export default function ClickGrid(): JSX.Element {
  const [active, setActive] = useState<boolean[]>(
    Array(GRID_SIZE).fill(false)
  );
  const [order, setOrder] = useState<number[]>([]);
  const [isReplaying, setIsReplaying] = useState(false);

  const timeoutsRef = useRef<number[]>([]);
  
  const handleClick = (index: number) => {
    if (active[index] || isReplaying) return;

    setActive(prev => {
      const copy = [...prev];
      copy[index] = true;
      return copy;
    });

    setOrder(prev => [...prev, index]);
  };

useEffect(() => {
  if (order.length === GRID_SIZE) {
    setIsReplaying(true);

    const reversed = [...order].reverse();

    const startDelay = window.setTimeout(() => {
      reversed.forEach((idx, i) => {
        const t = window.setTimeout(() => {
          setActive(prev => {
            const copy = [...prev];
            copy[idx] = false;
            return copy;
          });

          if (i === reversed.length - 1) {
            const endTimer = window.setTimeout(() => {
              setOrder([]);
              setIsReplaying(false);
            }, 1000);

            timeoutsRef.current.push(endTimer);
          }
        }, i * 1000);

        timeoutsRef.current.push(t);
      });
    }, 1000);

    timeoutsRef.current.push(startDelay);

    return () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }
}, [order]);

  return (
    <div style={styles.wrapper}>
      <div style={styles.grid}>
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <div
            key={i}
            onClick={() => handleClick(i)}
            style={{
              ...styles.box,
              backgroundColor: active[i] ? "#22c55e" : "#e5e7eb",
              cursor: active[i] || isReplaying ? "not-allowed" : "pointer",
            }}
          >
            {i}
          </div>
        ))}
      </div>
    </div>
  );
};

// Styles
const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 100px)",
    gap: "16px",
  },
  box: {
    height: "100px",
    width: "100px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    fontWeight: "bold",
    transition: "background-color 0.3s ease, transform 0.2s ease",
    userSelect: "none",
  },
};

