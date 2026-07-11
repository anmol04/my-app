"use client"
import { useState } from "react";
import ProgressBar from "./ProgressBar";

const App = () => {
  const [progress, setProgress] = useState(30);

  return (
    <div className="p-10 space-y-4">
      <ProgressBar value={progress} />

      <div className="flex gap-4">
        <button
          onClick={() => setProgress((p) => Math.min(p + 10, 100))}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Increase
        </button>

        <button
          onClick={() => setProgress((p) => Math.max(p - 10, 0))}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Decrease
        </button>
      </div>
    </div>
  );
};

export default App;